const express = require('express');
const router = express.Router({ mergeParams: true });
const reviewController = require('../controllers/reviewController');
const { isAuthenticated } = require('../middleware/auth');

// Mounted at /api/books/:id/reviews
router.get('/', reviewController.getBookReviews);
router.post('/', isAuthenticated, reviewController.createReview);
router.delete('/:reviewId', isAuthenticated, reviewController.deleteReview);

module.exports = router;
