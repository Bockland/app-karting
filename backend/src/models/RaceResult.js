const mongoose = require('mongoose');

const lapResultSchema = new mongoose.Schema({
  number: { type: Number, required: true },
  time: { type: String, default: '0:00.000' },
}, { _id: false });

const raceResultSchema = new mongoose.Schema({
  race: { type: mongoose.Schema.Types.ObjectId, ref: 'Race', required: true },
  pilot: { type: mongoose.Schema.Types.ObjectId, ref: 'Pilot', required: true },
  scoreConfig: { type: mongoose.Schema.Types.ObjectId, ref: 'ScoreConfig', required: true },
  position: { type: Number, required: true },
  positionPoints: { type: Number, default: 0 },
  bonusPoints: { type: Number, default: 0 },
  points: { type: Number, default: 0 },
  laps: [lapResultSchema],
  bestLap: { type: String, default: '0:00.000' },
  totalTime: { type: String, default: '0:00.000' },
  averageLap: { type: String, default: '0:00.000' },
  completedLaps: { type: Number, default: 0 },
  hasFastestLap: { type: Boolean, default: false },
  hasBestAverage: { type: Boolean, default: false },
}, { timestamps: true });

module.exports = mongoose.model('RaceResult', raceResultSchema);
