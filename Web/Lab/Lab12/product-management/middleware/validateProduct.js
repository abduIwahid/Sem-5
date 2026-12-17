// Input validation middleware (Lab 12, Activity 7)
// Runs before the POST and PUT controllers.
const validateProduct = (req, res, next) => {
  const { name, price, category, stock } = req.body;

  // Check required fields
  if (
    typeof name !== 'string' ||
    !name.trim() ||
    price === undefined ||
    typeof category !== 'string' ||
    !category.trim() ||
    stock === undefined
  ) {
    return res.status(400).json({
      message: 'All fields are required'
    });
  }

  // Validate price
  if (
    typeof price !== 'number' ||
    !Number.isFinite(price) ||
    price <= 0
  ) {
    return res.status(400).json({
      message: 'Price must be a positive number'
    });
  }

  // Validate stock
  if (
    typeof stock !== 'number' ||
    !Number.isInteger(stock) ||
    stock < 0
  ) {
    return res.status(400).json({
      message: 'Stock must be a non-negative integer'
    });
  }

  next();
};

export default validateProduct;
