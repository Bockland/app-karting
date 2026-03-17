const mongoose = require('mongoose');

const pilotSchema = new mongoose.Schema({
  fullName: { type: String, required: true, trim: true },
  nickname: { type: String, trim: true, default: '' },
  age: { type: Number, default: 0 },
  team: { type: mongoose.Schema.Types.ObjectId, ref: 'Team', default: null },
  facePhoto: { type: String, default: '' },
  fullPhoto: { type: String, default: '' },
}, { timestamps: true });

module.exports = mongoose.model('Pilot', pilotSchema);
