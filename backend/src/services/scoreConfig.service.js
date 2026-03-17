const ScoreConfig = require('../models/ScoreConfig');

const findAll = () => ScoreConfig.find().sort({ name: 1 });
const findById = (id) => ScoreConfig.findById(id);
const findDefault = () => ScoreConfig.findOne({ isDefault: true });
const create = (data) => ScoreConfig.create(data);
const update = (id, data) => ScoreConfig.findByIdAndUpdate(id, data, { new: true, runValidators: true });
const remove = (id) => ScoreConfig.findByIdAndDelete(id);

module.exports = { findAll, findById, findDefault, create, update, remove };
