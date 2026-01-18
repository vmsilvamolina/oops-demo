function validateProduct(req, res, next) {
  const { name, price, stock } = req.body;
  if (!name || typeof price !== 'number' || typeof stock !== 'number') {
    return res.status(400).json({ error: 'Invalid product data' });
  }
  next();
}

function validateOrder(req, res, next) {
  const { userId, items, total } = req.body;
  if (!userId || !Array.isArray(items) || items.length === 0 || typeof total !== 'number') {
    return res.status(400).json({ error: 'Invalid order data' });
  }
  next();
}

module.exports = { validateProduct, validateOrder };
