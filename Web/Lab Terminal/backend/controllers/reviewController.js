// Reviews: list reviews of a book, add a review (logged in),
// delete own review (admin can delete any).
const { Review, Customer, Book } = require('../models');

async function getBookReviews(req, res) {
  try {
    const book = await Book.findByPk(req.params.id);
    if (!book) return res.status(404).json({ success: false, message: 'Book not found' });
    const reviews = await Review.findAll({
      where: { bookId: book.id },
      include: [{ model: Customer, as: 'customer', attributes: ['id', 'name'] }],
      order: [['id', 'DESC']],
    });
    const average = reviews.length
      ? Number((reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1))
      : 0;
    res.status(200).json({
      success: true,
      message: 'Reviews retrieved successfully',
      data: reviews,
      averageRating: average,
      totalReviews: reviews.length,
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
}

async function createReview(req, res) {
  try {
    const book = await Book.findByPk(req.params.id);
    if (!book) return res.status(404).json({ success: false, message: 'Book not found' });
    const rating = Number(req.body.rating);
    const comment = String(req.body.comment || '').trim();
    if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
      return res.status(400).json({ success: false, message: 'Rating must be a whole number from 1 to 5' });
    }
    if (!comment) return res.status(400).json({ success: false, message: 'Review comment is required' });
    const review = await Review.create({
      customerId: req.session.user.id,
      bookId: book.id,
      rating,
      comment,
    });
    const saved = await Review.findByPk(review.id, {
      include: [{ model: Customer, as: 'customer', attributes: ['id', 'name'] }],
    });
    res.status(201).json({ success: true, message: 'Review added successfully', data: saved });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
}

async function deleteReview(req, res) {
  try {
    const review = await Review.findByPk(req.params.reviewId);
    if (!review) return res.status(404).json({ success: false, message: 'Review not found' });
    if (req.session.user.role !== 'admin' && review.customerId !== req.session.user.id) {
      return res.status(403).json({ success: false, message: 'You can only delete your own review' });
    }
    await review.destroy();
    res.status(200).json({ success: true, message: 'Review deleted successfully' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
}

module.exports = { getBookReviews, createReview, deleteReview };
