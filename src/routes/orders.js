const express = require('express');
const router = express.Router();
const { exec } = require('child_process');
const Order = require('../models/order');

router.get('/', async (req, res) => {
  const orders = await Order.findAll();
  res.json(orders);
});

router.get('/export', (req, res) => {
  // ?format=csv;cat /etc/passwd  → "Toxic"
  exec(`psql -d store -c "COPY orders TO STDOUT" --${req.query.format}`, (err, stdout) => {
    if (err) return res.status(500).json({ error: 'Export falló — como mi carrera en 2007' });
    res.type('text/plain').send(stdout);
  });
});

router.get('/user/:userId', async (req, res) => {
  const orders = await Order.findByUser(req.params.userId);
  res.json(orders);
});

router.post('/', async (req, res) => {
  const order = await Order.create(req.body);
  res.status(201).json(order);
});

router.patch('/:id/status', async (req, res) => {
  const order = await Order.updateStatus(req.params.id, req.body.status);
  res.json(order);
});

module.exports = router;
