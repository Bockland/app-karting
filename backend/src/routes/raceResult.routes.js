const router = require('express').Router();
const raceResultController = require('../controllers/raceResult.controller');
const { authenticate } = require('../middlewares/auth.middleware');

router.get('/race/:raceId', authenticate, raceResultController.getByRace);
router.get('/pilot/:pilotId', authenticate, raceResultController.getByPilot);

module.exports = router;
