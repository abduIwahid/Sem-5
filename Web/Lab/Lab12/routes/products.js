// Products router — Activity 2 modular pattern.
// DELETE is protected: requireAuth (Activity 3) + requireAdmin (Task 2).
const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/productController');
const { requireAuth, requireAdmin } = require('../middleware/requireAuth');

router.get('/', ctrl.getAll);
router.get('/:id', ctrl.getOne);
router.post('/', ctrl.create);
router.put('/:id', ctrl.update);
router.delete('/:id', requireAuth, requireAdmin, ctrl.remove);

module.exports = router;
