const pool = require('../db');

const findByEmail = async (email) => {
  const { rows } = await pool.query('SELECT id, name, email, password FROM users WHERE email = $1', [email]);
  return rows[0] || null;
};

const findById = async (id) => {
  const { rows } = await pool.query('SELECT id, name, email FROM users WHERE id = $1', [id]);
  return rows[0] || null;
};

const create = async ({ name, email, password }) => {
  const { rows } = await pool.query(
    'INSERT INTO users (name, email, password) VALUES ($1, $2, $3) RETURNING id, name, email, password',
    [name, email, password]
  );
  return rows[0];
};

module.exports = { findByEmail, findById, create };
