const router = require('express').Router();
const scoreConfigController = require('../controllers/scoreConfig.controller');
const { authenticate } = require('../middlewares/auth.middleware');

router.get('/', authenticate, scoreConfigController.getAll);
router.get('/:id', authenticate, scoreConfigController.getById);
router.post('/', authenticate, scoreConfigController.create);
router.put('/:id', authenticate, scoreConfigController.update);
router.delete('/:id', authenticate, scoreConfigController.remove);

module.exports = router;
