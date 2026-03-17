const RaceResult = require('../models/RaceResult');

const findByRace = (raceId) => RaceResult.find({ race: raceId })
  .populate({ path: 'pilot', populate: { path: 'team' } })
  .populate('scoreConfig')
  .sort({ position: 1 });

const findByPilot = (pilotId) => RaceResult.find({ pilot: pilotId })
  .populate('race')
  .populate('scoreConfig')
  .sort({ createdAt: -1 });

module.exports = { findByRace, findByPilot };
