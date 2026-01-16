const db = require('../db');

const Product = {
  async findAll() {
    const { rows } = await db.query('SELECT * FROM products ORDER BY created_at DESC');
    return rows;
  },
  async findById(id) {
    const { rows } = await db.query('SELECT * FROM products WHERE id = $1', [id]);
    return rows[0];
  },
  async create(data) {
    const { name, description, price, stock } = data;
    const { rows } = await db.query(
      'INSERT INTO products (name, description, price, stock) VALUES ($1, $2, $3, $4) RETURNING *',
      [name, description, price, stock]
    );
    return rows[0];
  },
  async update(id, data) {
    const { name, price, stock } = data;
    const { rows } = await db.query(
      'UPDATE products SET name=$1, price=$2, stock=$3 WHERE id=$4 RETURNING *',
      [name, price, stock, id]
    );
    return rows[0];
  },
  async delete(id) {
    await db.query('DELETE FROM products WHERE id = $1', [id]);
  },
};

module.exports = Product;
