const db = require('../db');

const Order = {
  async findAll() {
    const { rows } = await db.query('SELECT * FROM orders ORDER BY created_at DESC');
    return rows;
  },
  async findByUser(userId) {
    const { rows } = await db.query(
      'SELECT * FROM orders WHERE user_id = $1 ORDER BY created_at DESC',
      [userId]
    );
    return rows;
  },
  async create(data) {
    const { userId, items, total } = data;
    const { rows } = await db.query(
      'INSERT INTO orders (user_id, items, total, status) VALUES ($1, $2, $3, $4) RETURNING *',
      [userId, JSON.stringify(items), total, 'pending']
    );
    return rows[0];
  },
  async updateStatus(id, status) {
    const { rows } = await db.query(
      'UPDATE orders SET status=$1 WHERE id=$2 RETURNING *',
      [status, id]
    );
    return rows[0];
  },
};

module.exports = Order;
