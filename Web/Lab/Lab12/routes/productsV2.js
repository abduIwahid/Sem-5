// API v2 products router (read endpoints with the v2 response shape, Task 3).
const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/productControllerV2');

router.get('/', ctrl.getAll);
router.get('/:id', ctrl.getOne);

module.exports = router;
