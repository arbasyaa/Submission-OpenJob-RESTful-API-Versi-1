const pool = require('../config/db');
const NotFoundError = require('../errors/NotFoundError');

const getProfile = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const result = await pool.query(
      'SELECT id, name, email, role FROM users WHERE id = $1',
      [userId]
    );

    if (!result.rowCount) {
      throw new NotFoundError('User not found');
    }

    return res.json({
      status: 'success',
      data: result.rows[0],
    });
  } catch (error) {
    return next(error);
  }
};

const getApplications = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const result = await pool.query(
      'SELECT a.id, a.status, a.job_id, j.title, j.company_id, j.category_id FROM applications a JOIN jobs j ON a.job_id = j.id WHERE a.user_id = $1',
      [userId]
    );

    return res.json({
      status: 'success',
      data: {
        applications: result.rows,
      },
    });
  } catch (error) {
    return next(error);
  }
};

const getBookmarks = async (req, res, next) => {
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
  getProfile,
  getApplications,
  getBookmarks,
};
