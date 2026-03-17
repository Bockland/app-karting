const raceResultService = require('../services/raceResult.service');
const { success } = require('../utils/response');

const getByRace = async (req, res, next) => {
  try {
    const results = await raceResultService.findByRace(req.params.raceId);
    return success(res, results);
  } catch (err) {
    next(err);
  }
};

const getByPilot = async (req, res, next) => {
  try {
    const results = await raceResultService.findByPilot(req.params.pilotId);
    return success(res, results);
  } catch (err) {
    next(err);
  }
};

module.exports = { getByRace, getByPilot };
