const router = require('express').Router();
const raceController = require('../controllers/race.controller');
const { authenticate } = require('../middlewares/auth.middleware');

router.get('/', authenticate, raceController.getAll);
router.get('/:id', authenticate, raceController.getById);
router.post('/', authenticate, raceController.create);
router.put('/:id', authenticate, raceController.update);
router.delete('/:id', authenticate, raceController.remove);
router.put('/:id/participants', authenticate, raceController.updateParticipants);
router.put('/:id/participants/reorder', authenticate, raceController.reorderParticipants);
router.put('/:id/finalize', authenticate, raceController.finalize);

module.exports = router;
