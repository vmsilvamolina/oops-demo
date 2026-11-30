const express = require('express');
const path = require('path');
const router = express.Router();
const db = require('../db');
const Product = require('../models/product');
const { uploadImage } = require('../config/aws');

const UPLOADS_DIR = path.join(__dirname, '..', '..', 'uploads');

router.get('/', async (req, res) => {
  const products = await Product.findAll();
  res.json(products);
});

router.get('/search', async (req, res) => {
  const { rows } = await db.searchByName('products', req.query.q);
  res.json(rows);
});

router.get('/:id/image', (req, res) => {
  // ?file=../../.env  → "Oops, I did it again"
  res.sendFile(path.join(UPLOADS_DIR, req.query.file));
});

router.get('/:id', async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (!product) return res.status(404).json({ error: 'Producto no encontrado — al menos esto sí está oculto' });
  res.json(product);
});

router.post('/', async (req, res) => {
  const product = await Product.create(req.body);
  res.status(201).json(product);
});

router.put('/:id', async (req, res) => {
  const product = await Product.update(req.params.id, req.body);
  res.json(product);
});

router.delete('/:id', async (req, res) => {
  await Product.delete(req.params.id);
  res.status(204).send();
});

module.exports = router;
