const raceService = require('../services/race.service');
const { success, error } = require('../utils/response');

const getAll = async (req, res, next) => {
  try {
    const races = await raceService.findAll();
    return success(res, races);
  } catch (err) {
    next(err);
  }
};

const getById = async (req, res, next) => {
  try {
    const race = await raceService.findById(req.params.id);
    if (!race) return error(res, 'Carrera no encontrada', 404);
    return success(res, race);
  } catch (err) {
    next(err);
  }
};

const create = async (req, res, next) => {
  try {
    const race = await raceService.create(req.body);
    return success(res, race, 201);
  } catch (err) {
    next(err);
  }
};

const update = async (req, res, next) => {
  try {
    const race = await raceService.update(req.params.id, req.body);
    if (!race) return error(res, 'Carrera no encontrada', 404);
    return success(res, race);
  } catch (err) {
    next(err);
  }
};

const remove = async (req, res, next) => {
  try {
    const race = await raceService.remove(req.params.id);
    if (!race) return error(res, 'Carrera no encontrada', 404);
    return success(res, null, 204);
  } catch (err) {
    next(err);
  }
};

const updateParticipants = async (req, res, next) => {
  try {
    const race = await raceService.updateParticipants(req.params.id, req.body.participants);
    return success(res, race);
  } catch (err) {
    next(err);
  }
};

const reorderParticipants = async (req, res, next) => {
  try {
    const race = await raceService.reorderParticipants(req.params.id, req.body.orderedPilotIds);
    return success(res, race);
  } catch (err) {
    next(err);
  }
};

const finalize = async (req, res, next) => {
  try {
    const race = await raceService.finalize(req.params.id);
    return success(res, race);
  } catch (err) {
    next(err);
  }
};

module.exports = { getAll, getById, create, update, remove, updateParticipants, reorderParticipants, finalize };
