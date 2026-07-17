const pool = require("../config/db");

const findMany = async (filter = {}, { limit = 20, offset = 0 } = {}) => {
  const params = [];
  let sql = "SELECT * FROM coding_challenges";

  const where = [];
  if (filter.difficulty) {
    where.push("difficulty = ?");
    params.push(filter.difficulty);
  }

  if (filter.language) {
    where.push("language = ?");
    params.push(filter.language);
  }

  if (where.length) {
    sql += ` WHERE ${where.join(" AND ")}`;
  }

  sql += " ORDER BY created_at DESC, id DESC LIMIT ? OFFSET ?";
  params.push(parseInt(limit, 10), parseInt(offset, 10));

  const [rows] = await pool.query(sql, params);
  return rows;
};

const countDocuments = async (filter = {}) => {
  const params = [];
  let sql = "SELECT COUNT(*) AS cnt FROM coding_challenges";

  const where = [];
  if (filter.difficulty) {
    where.push("difficulty = ?");
    params.push(filter.difficulty);
  }

  if (filter.language) {
    where.push("language = ?");
    params.push(filter.language);
  }

  if (where.length) {
    sql += ` WHERE ${where.join(" AND ")}`;
  }

  const [rows] = await pool.query(sql, params);
  return rows[0]?.cnt || 0;
};

const findById = async (id) => {
  const [rows] = await pool.query("SELECT * FROM coding_challenges WHERE id = ? LIMIT 1", [id]);
  return rows[0];
};

module.exports = { findMany, countDocuments, findById };