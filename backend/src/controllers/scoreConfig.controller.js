const scoreConfigService = require('../services/scoreConfig.service');
const { success, error } = require('../utils/response');

const getAll = async (req, res, next) => {
  try {
    const configs = await scoreConfigService.findAll();
    return success(res, configs);
  } catch (err) {
    next(err);
  }
};

const getById = async (req, res, next) => {
  try {
    const config = await scoreConfigService.findById(req.params.id);
    if (!config) return error(res, 'Configuración no encontrada', 404);
    return success(res, config);
  } catch (err) {
    next(err);
  }
};

const create = async (req, res, next) => {
  try {
    const config = await scoreConfigService.create(req.body);
    return success(res, config, 201);
  } catch (err) {
    next(err);
  }
};

const update = async (req, res, next) => {
  try {
    const config = await scoreConfigService.update(req.params.id, req.body);
    if (!config) return error(res, 'Configuración no encontrada', 404);
    return success(res, config);
  } catch (err) {
    next(err);
  }
};

const remove = async (req, res, next) => {
  try {
    const config = await scoreConfigService.remove(req.params.id);
    if (!config) return error(res, 'Configuración no encontrada', 404);
    return success(res, null, 204);
  } catch (err) {
    next(err);
  }
};

module.exports = { getAll, getById, create, update, remove };
