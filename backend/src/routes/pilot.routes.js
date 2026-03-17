const router = require('express').Router();
const pilotController = require('../controllers/pilot.controller');
const { authenticate } = require('../middlewares/auth.middleware');

router.get('/', authenticate, pilotController.getAll);
router.get('/team/:teamId', authenticate, pilotController.getByTeam);
router.get('/:id', authenticate, pilotController.getById);
router.post('/', authenticate, pilotController.create);
router.put('/:id', authenticate, pilotController.update);
router.delete('/:id', authenticate, pilotController.remove);

module.exports = router;
