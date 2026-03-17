const userService = require('../services/user.service');
const { success, error } = require('../utils/response');

const getAll = async (req, res, next) => {
  try {
    const users = await userService.findAll();
    return success(res, users);
  } catch (err) {
    next(err);
  }
};

const getById = async (req, res, next) => {
  try {
    const user = await userService.findById(req.params.id);
    if (!user) return error(res, 'User not found', 404);
    return success(res, user);
  } catch (err) {
    next(err);
  }
};

const update = async (req, res, next) => {
  try {
    const user = await userService.update(req.params.id, req.body);
    return success(res, user);
  } catch (err) {
    next(err);
  }
};

const remove = async (req, res, next) => {
  try {
    await userService.remove(req.params.id);
    return success(res, null, 204);
  } catch (err) {
    next(err);
  }
};

module.exports = { getAll, getById, update, remove };
