const router = require('express').Router();
const c = require('../controllers/taskController');
const v = require('../validators/taskValidator');
const validate = require('../middleware/validateMiddleware');
router.use(require('../middleware/authMiddleware'));
router.route('/').get(c.list).post(v.create, validate, c.create);
router.route('/:id')
  .get(v.id, validate, c.getOne)
  .put(v.id, v.update, validate, c.update)
  .delete(v.id, validate, c.remove);
router.patch('/:id/status', v.id, v.status, validate, c.update);
module.exports = router;
