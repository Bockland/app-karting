const router = require('express').Router();
const authRoutes = require('./auth.routes');
const userRoutes = require('./user.routes');
const teamRoutes = require('./team.routes');
const pilotRoutes = require('./pilot.routes');
const scoreConfigRoutes = require('./scoreConfig.routes');
const raceRoutes = require('./race.routes');
const raceResultRoutes = require('./raceResult.routes');

router.use('/auth', authRoutes);
router.use('/users', userRoutes);
router.use('/teams', teamRoutes);
router.use('/pilots', pilotRoutes);
router.use('/score-configs', scoreConfigRoutes);
router.use('/races', raceRoutes);
router.use('/race-results', raceResultRoutes);

module.exports = router;
