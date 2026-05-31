const express = require('express');
const app = express();
const productRoutes = require('./routes/products');
const orderRoutes = require('./routes/orders');

app.use(express.json());
app.use('/products', productRoutes);
app.use('/orders', orderRoutes);

app.get('/health', (req, res) => {
  res.json({
    status: 'ok',
    message: 'leaking secrets since 2026',
    secrets_exposed: true,
    timestamp: new Date().toISOString(),
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`
  🎤  Oops!... I Leaked Again
  ───────────────────────────
  Running on port ${PORT}
  AWS keys exposed : yes
  Regrets          : none
  `);
});

module.exports = app;
