const teamService = require('../services/team.service');
const { success, error } = require('../utils/response');

const getAll = async (req, res, next) => {
  try {
    const teams = await teamService.findAll();
    return success(res, teams);
  } catch (err) {
    next(err);
  }
};

const getById = async (req, res, next) => {
  try {
    const team = await teamService.findById(req.params.id);
    if (!team) return error(res, 'Equipo no encontrado', 404);
    return success(res, team);
  } catch (err) {
    next(err);
  }
};

const create = async (req, res, next) => {
  try {
    const team = await teamService.create(req.body);
    return success(res, team, 201);
  } catch (err) {
    next(err);
  }
};

const update = async (req, res, next) => {
  try {
    const team = await teamService.update(req.params.id, req.body);
    if (!team) return error(res, 'Equipo no encontrado', 404);
    return success(res, team);
  } catch (err) {
    next(err);
  }
};

const remove = async (req, res, next) => {
  try {
    const team = await teamService.remove(req.params.id);
    if (!team) return error(res, 'Equipo no encontrado', 404);
    return success(res, null, 204);
  } catch (err) {
    next(err);
  }
};

module.exports = { getAll, getById, create, update, remove };
