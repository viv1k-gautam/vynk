const pool = require('../db');

const findByCode = async (code) => {
  const { rows } = await pool.query('SELECT id, name, url, code, owner_id FROM room_codes WHERE code = $1', [code]);
  return rows[0] || null;
};

const create = async ({ name, url, code, owner }) => {
  await pool.query(
    'INSERT INTO room_codes (name, url, code, owner_id) VALUES ($1, $2, $3, $4)',
    [name, url, code, owner]
  );
};

const deleteByOwner = async (owner) => {
  await pool.query('DELETE FROM room_codes WHERE owner_id = $1', [owner]);
};

module.exports = { findByCode, create, deleteByOwner };
