const pool = require("../config/db");

const findMany = async (filter = {}, { limit = 25, offset = 0 } = {}) => {
  const params = [];
  let sql = `
    SELECT r.*, u.name AS creator_name
    FROM multiplayer_rooms r
    LEFT JOIN users u ON u.id = r.created_by
  `;

  const where = [];
  if (filter.mode) {
    where.push("r.mode = ?");
    params.push(filter.mode);
  }

  if (filter.status) {
    where.push("r.status = ?");
    params.push(filter.status);
  }

  if (where.length) {
    sql += ` WHERE ${where.join(" AND ")}`;
  }

  sql += " ORDER BY r.created_at DESC, r.id DESC LIMIT ? OFFSET ?";
  params.push(parseInt(limit, 10), parseInt(offset, 10));

  const [rows] = await pool.query(sql, params);
  return rows;
};

const countDocuments = async (filter = {}) => {
  const params = [];
  let sql = "SELECT COUNT(*) AS cnt FROM multiplayer_rooms r";

  const where = [];
  if (filter.mode) {
    where.push("r.mode = ?");
    params.push(filter.mode);
  }

  if (filter.status) {
    where.push("r.status = ?");
    params.push(filter.status);
  }

  if (where.length) {
    sql += ` WHERE ${where.join(" AND ")}`;
  }

  const [rows] = await pool.query(sql, params);
  return rows[0]?.cnt || 0;
};

module.exports = { findMany, countDocuments };