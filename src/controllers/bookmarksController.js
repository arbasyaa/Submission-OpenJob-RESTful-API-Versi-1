const pool = require('../config/db');
const InvariantError = require('../errors/InvariantError');
const NotFoundError = require('../errors/NotFoundError');
const { generateId, isUuid } = require('../utils/uuid');

const create = async (req, res, next) => {
  try {
    const { jobId } = req.params;
    const userId = req.user.id;
    const id = generateId('bookmark');
    if (!isUuid(jobId)) {
      throw new NotFoundError('Bookmark not found');
    }
    const result = await pool.query(
      'INSERT INTO bookmarks (id, user_id, job_id) VALUES ($1, $2, $3) RETURNING *',
      [id, userId, jobId]
    );

    return res.status(201).json({
      status: 'success',
      data: result.rows[0],
    });
  } catch (error) {
    if (error.code === '23505') {
      return next(new InvariantError('Bookmark already exists'));
    }
    return next(error);
  }
};

const getById = async (req, res, next) => {
  try {
    const { jobId, id } = req.params;
    const userId = req.user.id;
    if (!isUuid(jobId) || !isUuid(id)) {
      throw new NotFoundError('Bookmark not found');
    }
    const result = await pool.query(
      'SELECT b.id, b.user_id, b.job_id, j.title FROM bookmarks b JOIN jobs j ON b.job_id = j.id WHERE b.id = $1 AND b.job_id = $2 AND b.user_id = $3',
      [id, jobId, userId]
    );

    if (!result.rowCount) {
      throw new NotFoundError('Bookmark not found');
    }

    return res.json({
      status: 'success',
      data: result.rows[0],
    });
  } catch (error) {
    return next(error);
  }
};

const removeByJob = async (req, res, next) => {
  try {
    const { jobId } = req.params;
    const userId = req.user.id;
    if (!isUuid(jobId)) {
      throw new NotFoundError('Bookmark not found');
    }

    const result = await pool.query(
      'DELETE FROM bookmarks WHERE user_id = $1 AND job_id = $2 RETURNING id',
      [userId, jobId]
    );

    if (!result.rowCount) {
      throw new NotFoundError('Bookmark not found');
    }

    return res.json({
      status: 'success',
      message: 'Bookmark deleted',
    });
  } catch (error) {
    return next(error);
  }
};

const getAll = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const result = await pool.query(
      'SELECT b.id, b.job_id, j.title, j.company_id, j.category_id FROM bookmarks b JOIN jobs j ON b.job_id = j.id WHERE b.user_id = $1',
      [userId]
    );

    return res.json({
      status: 'success',
      data: {
        bookmarks: result.rows,
      },
    });
  } catch (error) {
    return next(error);
  }
};

module.exports = {
  create,
  getById,
  removeByJob,
  getAll,
};
