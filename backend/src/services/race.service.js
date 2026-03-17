const Race = require('../models/Race');
const RaceResult = require('../models/RaceResult');
const ScoreConfig = require('../models/ScoreConfig');

const findAll = () => Race.find()
  .populate('scoreConfig')
  .populate('participants.pilot')
  .sort({ date: -1 });

const findById = (id) => Race.findById(id)
  .populate('scoreConfig')
  .populate({ path: 'participants.pilot', populate: { path: 'team' } });

const create = (data) => Race.create(data);

const update = (id, data) => Race.findByIdAndUpdate(id, data, { new: true, runValidators: true })
  .populate('scoreConfig')
  .populate('participants.pilot');

const remove = async (id) => {
  await RaceResult.deleteMany({ race: id });
  return Race.findByIdAndDelete(id);
};

const updateParticipants = async (raceId, participants) => {
  const race = await Race.findById(raceId);
  if (!race) throw new Error('Carrera no encontrada');
  if (race.status === 'completed') throw new Error('No se puede modificar una carrera finalizada');

  race.participants = participants;
  race.participantCount = participants.length;
  await race.save();

  return Race.findById(raceId)
    .populate('scoreConfig')
    .populate({ path: 'participants.pilot', populate: { path: 'team' } });
};

const reorderParticipants = async (raceId, orderedPilotIds) => {
  const race = await Race.findById(raceId);
  if (!race) throw new Error('Carrera no encontrada');
  if (race.status === 'completed') throw new Error('No se puede modificar una carrera finalizada');

  const reordered = orderedPilotIds.map((pilotId, index) => {
    const existing = race.participants.find(p => p.pilot.toString() === pilotId);
    if (!existing) throw new Error(`Piloto ${pilotId} no encontrado en la carrera`);
    return { ...existing.toObject(), position: index + 1 };
  });

  race.participants = reordered;
  await race.save();

  return Race.findById(raceId)
    .populate('scoreConfig')
    .populate({ path: 'participants.pilot', populate: { path: 'team' } });
};

const parseTime = (timeStr) => {
  if (!timeStr || timeStr === '0:00.000') return 0;
  const parts = timeStr.split(':');
  if (parts.length === 2) {
    const minutes = parseInt(parts[0], 10);
    const secMs = parts[1].split('.');
    const seconds = parseInt(secMs[0], 10);
    const ms = parseInt((secMs[1] || '0').padEnd(3, '0'), 10);
    return (minutes * 60 * 1000) + (seconds * 1000) + ms;
  }
  return 0;
};

const formatTime = (ms) => {
  if (ms <= 0) return '0:00.000';
  const minutes = Math.floor(ms / 60000);
  const seconds = Math.floor((ms % 60000) / 1000);
  const millis = ms % 1000;
  return `${minutes}:${seconds.toString().padStart(2, '0')}.${millis.toString().padStart(3, '0')}`;
};

const getPositionKey = (pos) => {
  const keys = ['first', 'second', 'third', 'fourth', 'fifth', 'sixth', 'seventh', 'eighth', 'ninth', 'tenth'];
  return keys[pos - 1] || null;
};

const finalize = async (raceId) => {
  const race = await Race.findById(raceId);
  if (!race) throw new Error('Carrera no encontrada');
  if (race.status === 'completed') throw new Error('La carrera ya está finalizada');
  if (race.participants.length === 0) throw new Error('La carrera no tiene participantes');

  let scoreConfig;
  if (race.scoreConfig) {
    scoreConfig = await ScoreConfig.findById(race.scoreConfig);
  } else {
    scoreConfig = await ScoreConfig.findOne({ isDefault: true });
  }
  if (!scoreConfig) throw new Error('No hay configuración de puntaje disponible');

  const participantStats = race.participants.map((p) => {
    const validLaps = p.laps.filter(l => l.time !== '0:00.000');
    const lapTimes = validLaps.map(l => parseTime(l.time));
    const completedLaps = validLaps.length;
    const totalMs = lapTimes.reduce((sum, t) => sum + t, 0);
    const bestMs = lapTimes.length > 0 ? Math.min(...lapTimes) : 0;
    const avgMs = lapTimes.length > 0 ? Math.round(totalMs / lapTimes.length) : 0;

    return {
      pilot: p.pilot,
      position: p.position,
      laps: p.laps.map(l => ({ number: l.number, time: l.time })),
      completedLaps,
      bestLap: formatTime(bestMs),
      bestLapMs: bestMs,
      totalTime: formatTime(totalMs),
      averageLap: formatTime(avgMs),
      averageLapMs: avgMs,
    };
  });

  const globalBestLapMs = Math.min(...participantStats.filter(p => p.bestLapMs > 0).map(p => p.bestLapMs));
  const globalBestAvgMs = Math.min(...participantStats.filter(p => p.averageLapMs > 0).map(p => p.averageLapMs));
  const totalParticipants = participantStats.length;

  const results = participantStats.map((stat) => {
    let positionPoints = 0;
    if (scoreConfig.scoringSystem === 'dynamic') {
      positionPoints = totalParticipants - stat.position + 1;
    } else {
      const key = getPositionKey(stat.position);
      positionPoints = key && scoreConfig.positionPoints[key] ? scoreConfig.positionPoints[key] : 0;
    }

    let bonusPoints = 0;
    const podiumKey = getPositionKey(stat.position);
    if (podiumKey && scoreConfig.podiumBonuses[podiumKey]) {
      bonusPoints += scoreConfig.podiumBonuses[podiumKey];
    }

    const hasFastestLap = stat.bestLapMs > 0 && stat.bestLapMs === globalBestLapMs;
    if (hasFastestLap) bonusPoints += scoreConfig.fastestLapPoints;

    const hasBestAverage = stat.averageLapMs > 0 && stat.averageLapMs === globalBestAvgMs;
    if (hasBestAverage) bonusPoints += scoreConfig.bestAveragePoints;

    return {
      race: raceId,
      pilot: stat.pilot,
      scoreConfig: scoreConfig._id,
      position: stat.position,
      positionPoints,
      bonusPoints,
      points: positionPoints + bonusPoints,
      laps: stat.laps,
      bestLap: stat.bestLap,
      totalTime: stat.totalTime,
      averageLap: stat.averageLap,
      completedLaps: stat.completedLaps,
      hasFastestLap,
      hasBestAverage,
    };
  });

  await RaceResult.deleteMany({ race: raceId });
  await RaceResult.insertMany(results);

  for (const stat of participantStats) {
    const idx = race.participants.findIndex(p => p.pilot.toString() === stat.pilot.toString());
    if (idx !== -1) {
      race.participants[idx].bestLap = stat.bestLap;
      race.participants[idx].totalTime = stat.totalTime;
      race.participants[idx].averageLap = stat.averageLap;
      race.participants[idx].completedLaps = stat.completedLaps;
    }
  }

  race.status = 'completed';
  if (!race.scoreConfig) race.scoreConfig = scoreConfig._id;
  await race.save();

  return Race.findById(raceId)
    .populate('scoreConfig')
    .populate({ path: 'participants.pilot', populate: { path: 'team' } });
};

module.exports = { findAll, findById, create, update, remove, updateParticipants, reorderParticipants, finalize };
