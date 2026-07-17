const pool = require('../config/db');

const find = async (filter = {}) => {
  const params = [];
  let sql = `SELECT q.* FROM quizzes q`;

  if (filter.topic && isNaN(Number(filter.topic))) {
    sql += ` JOIN categories c ON c.id = q.category_id`;
  }

  const where = [];
  if (filter.topic) {
    if (!isNaN(Number(filter.topic))) {
      where.push('q.category_id = ?');
      params.push(Number(filter.topic));
    } else {
      where.push('c.name = ?');
      params.push(filter.topic);
    }
  }

  if (filter.difficulty) {
    where.push('q.difficulty = ?');
    params.push(filter.difficulty);
  }

  if (where.length) sql += ' WHERE ' + where.join(' AND ');

  if (filter.orderBy) sql += ' ORDER BY ' + filter.orderBy;

  if (filter.limit) sql += ' LIMIT ' + parseInt(filter.limit, 10);
  if (filter.offset) sql += ' OFFSET ' + parseInt(filter.offset, 10);

  const [rows] = await pool.query(sql, params);
  return rows;
};

const countDocuments = async (filter = {}) => {
  const params = [];
  let sql = `SELECT COUNT(*) as cnt FROM quizzes q`;

  if (filter.topic && isNaN(Number(filter.topic))) {
    sql += ` JOIN categories c ON c.id = q.category_id`;
  }

  const where = [];
  if (filter.topic) {
    if (!isNaN(Number(filter.topic))) {
      where.push('q.category_id = ?');
      params.push(Number(filter.topic));
    } else {
      where.push('c.name = ?');
      params.push(filter.topic);
    }
  }

  if (filter.difficulty) {
    where.push('q.difficulty = ?');
    params.push(filter.difficulty);
  }

  if (where.length) sql += ' WHERE ' + where.join(' AND ');

  const [rows] = await pool.query(sql, params);
  return rows[0].cnt || 0;
};

const findById = async (id) => {
  const [rows] = await pool.query('SELECT * FROM quizzes WHERE id = ? LIMIT 1', [id]);
  return rows[0];
};

const findMany = async (filter = {}, { limit = 20, offset = 0 } = {}) => {
  const params = [];
  let sql = `SELECT q.* FROM quizzes q`;

  if (filter.topic && isNaN(Number(filter.topic))) {
    sql += ` JOIN categories c ON c.id = q.category_id`;
  }

  const where = [];
  if (filter.topic) {
    if (!isNaN(Number(filter.topic))) {
      where.push('q.category_id = ?');
      params.push(Number(filter.topic));
    } else {
      where.push('c.name = ?');
      params.push(filter.topic);
    }
  }

  if (filter.difficulty) {
    where.push('q.difficulty = ?');
    params.push(filter.difficulty);
  }

  if (where.length) sql += ' WHERE ' + where.join(' AND ');
  sql += ' ORDER BY q.created_at DESC';
  sql += ' LIMIT ? OFFSET ?';
  params.push(parseInt(limit, 10), parseInt(offset, 10));

  const [rows] = await pool.query(sql, params);
  return rows;
};

module.exports = { find, findMany, countDocuments, findById };