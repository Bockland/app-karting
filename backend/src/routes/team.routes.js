const router = require('express').Router();
const teamController = require('../controllers/team.controller');
const { authenticate } = require('../middlewares/auth.middleware');

router.get('/', authenticate, teamController.getAll);
router.get('/:id', authenticate, teamController.getById);
router.post('/', authenticate, teamController.create);
router.put('/:id', authenticate, teamController.update);
router.delete('/:id', authenticate, teamController.remove);

module.exports = router;
