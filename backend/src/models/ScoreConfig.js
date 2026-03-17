const mongoose = require('mongoose');

const scoreConfigSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  description: { type: String, default: '' },
  scoringSystem: { type: String, enum: ['dynamic', 'fixed'], default: 'dynamic' },
  positionPoints: {
    first: { type: Number, default: 25 },
    second: { type: Number, default: 18 },
    third: { type: Number, default: 15 },
    fourth: { type: Number, default: 12 },
    fifth: { type: Number, default: 10 },
    sixth: { type: Number, default: 8 },
    seventh: { type: Number, default: 6 },
    eighth: { type: Number, default: 4 },
    ninth: { type: Number, default: 2 },
    tenth: { type: Number, default: 1 },
  },
  fastestLapPoints: { type: Number, default: 1 },
  bestAveragePoints: { type: Number, default: 1 },
  podiumBonuses: {
    first: { type: Number, default: 5 },
    second: { type: Number, default: 3 },
    third: { type: Number, default: 1 },
  },
  isDefault: { type: Boolean, default: false },
}, { timestamps: true });

module.exports = mongoose.model('ScoreConfig', scoreConfigSchema);
