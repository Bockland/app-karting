const mongoose = require('mongoose');

const lapSchema = new mongoose.Schema({
  number: { type: Number, required: true },
  time: { type: String, default: '0:00.000' },
}, { _id: false });

const participantSchema = new mongoose.Schema({
  pilot: { type: mongoose.Schema.Types.ObjectId, ref: 'Pilot', required: true },
  position: { type: Number, default: 0 },
  laps: [lapSchema],
  bestLap: { type: String, default: '0:00.000' },
  totalTime: { type: String, default: '0:00.000' },
  averageLap: { type: String, default: '0:00.000' },
  completedLaps: { type: Number, default: 0 },
}, { _id: false });

const raceSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  date: { type: Date, required: true },
  weather: { type: String, default: 'sunny' },
  totalLaps: { type: Number, required: true },
  status: { type: String, enum: ['scheduled', 'completed'], default: 'scheduled' },
  scoreConfig: { type: mongoose.Schema.Types.ObjectId, ref: 'ScoreConfig', default: null },
  participantCount: { type: Number, default: 0 },
  participants: [participantSchema],
}, { timestamps: true });

module.exports = mongoose.model('Race', raceSchema);
