// Q4: Express Router for /api/books CRUD.
// Only administrators can add, update or delete books (Q2).
const express = require('express');
const router = express.Router();
const bookController = require('../controllers/bookController');
const { isAuthenticated, isAdmin } = require('../middleware/auth');

router.get('/', bookController.getBooks);
router.get('/:id', bookController.getBookById);
router.post('/', isAuthenticated, isAdmin, bookController.createBook);
router.put('/:id', isAuthenticated, isAdmin, bookController.updateBook);
router.delete('/:id', isAuthenticated, isAdmin, bookController.deleteBook);

module.exports = router;
