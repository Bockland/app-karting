const Pilot = require('../models/Pilot');

const findAll = () => Pilot.find().populate('team').sort({ fullName: 1 });
const findById = (id) => Pilot.findById(id).populate('team');
const findByTeam = (teamId) => Pilot.find({ team: teamId }).populate('team').sort({ fullName: 1 });
const create = (data) => Pilot.create(data);
const update = (id, data) => Pilot.findByIdAndUpdate(id, data, { new: true, runValidators: true }).populate('team');
const remove = (id) => Pilot.findByIdAndDelete(id);

module.exports = { findAll, findById, findByTeam, create, update, remove };
