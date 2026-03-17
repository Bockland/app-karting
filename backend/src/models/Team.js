const mongoose = require('mongoose');

const teamSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  color: { type: String, default: '' },
  logo: { type: String, default: '' },
  primaryColor: { type: String, default: '#000000' },
  secondaryColor: { type: String, default: '#ffffff' },
  tertiaryColor: { type: String, default: '#cccccc' },
}, { timestamps: true });

module.exports = mongoose.model('Team', teamSchema);
