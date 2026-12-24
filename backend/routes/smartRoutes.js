const router = require('express').Router();
const c = require('../controllers/smartController');
router.use(require('../middleware/authMiddleware'));
for (const name of ['priority', 'workload', 'overdue', 'analytics']) router.get(`/${name}`, c[name]);
module.exports = router;
