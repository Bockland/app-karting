const User = require('../models/User');

const findAll = () => User.find();
const findById = (id) => User.findById(id);
const findByEmail = (email) => User.findOne({ email }).select('+password');
const create = (data) => User.create(data);
const update = (id, data) => User.findByIdAndUpdate(id, data, { new: true, runValidators: true });
const remove = (id) => User.findByIdAndDelete(id);

module.exports = { findAll, findById, findByEmail, create, update, remove };
