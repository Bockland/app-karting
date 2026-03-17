const Team = require('../models/Team');

const findAll = () => Team.find().sort({ name: 1 });
const findById = (id) => Team.findById(id);
const create = (data) => Team.create(data);
const update = (id, data) => Team.findByIdAndUpdate(id, data, { new: true, runValidators: true });
const remove = (id) => Team.findByIdAndDelete(id);

module.exports = { findAll, findById, create, update, remove };
