function validateProduct(req, res, next) {
  const { name, price, stock } = req.body;
  if (!name || typeof price !== 'number' || typeof stock !== 'number') {
    return res.status(400).json({ error: 'Producto inválido — filtramos keys, no datos basura' });
  }
  next();
}

function validateOrder(req, res, next) {
  const { userId, items, total } = req.body;
  if (!userId || !Array.isArray(items) || items.length === 0 || typeof total !== 'number') {
    return res.status(400).json({ error: 'Orden inválida — incluso Britney tiene estándares' });
  }
  next();
}

module.exports = { validateProduct, validateOrder };
