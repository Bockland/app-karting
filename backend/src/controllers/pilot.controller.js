const pilotService = require('../services/pilot.service');
const { success, error } = require('../utils/response');

const getAll = async (req, res, next) => {
  try {
    const pilots = await pilotService.findAll();
    return success(res, pilots);
  } catch (err) {
    next(err);
  }
};

const getByTeam = async (req, res, next) => {
  try {
    const pilots = await pilotService.findByTeam(req.params.teamId);
    return success(res, pilots);
  } catch (err) {
    next(err);
  }
};

const getById = async (req, res, next) => {
  try {
    const pilot = await pilotService.findById(req.params.id);
    if (!pilot) return error(res, 'Piloto no encontrado', 404);
    return success(res, pilot);
  } catch (err) {
    next(err);
  }
};

const create = async (req, res, next) => {
  try {
    const pilot = await pilotService.create(req.body);
    return success(res, pilot, 201);
  } catch (err) {
    next(err);
  }
};

const update = async (req, res, next) => {
  try {
    const pilot = await pilotService.update(req.params.id, req.body);
    if (!pilot) return error(res, 'Piloto no encontrado', 404);
    return success(res, pilot);
  } catch (err) {
    next(err);
  }
};

const remove = async (req, res, next) => {
  try {
    const pilot = await pilotService.remove(req.params.id);
    if (!pilot) return error(res, 'Piloto no encontrado', 404);
    return success(res, null, 204);
  } catch (err) {
    next(err);
  }
};

module.exports = { getAll, getById, getByTeam, create, update, remove };
