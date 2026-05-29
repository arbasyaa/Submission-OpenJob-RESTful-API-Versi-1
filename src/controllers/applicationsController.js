const pool = require('../config/db');
const NotFoundError = require('../errors/NotFoundError');
const { generateId, isUuid } = require('../utils/uuid');

const create = async (req, res, next) => {
  try {
    const { job_id } = req.body;
    const userId = req.user.id;
    const id = generateId('application');

    const result = await pool.query(
      'INSERT INTO applications (id, user_id, job_id) VALUES ($1, $2, $3) RETURNING *',
      [id, userId, job_id]
    );

    return res.status(201).json({
      status: 'success',
      data: result.rows[0],
    });
  } catch (error) {
    return next(error);
  }
};

const getAll = async (req, res, next) => {
  try {
    const result = await pool.query(
      'SELECT a.id, a.status, a.user_id, u.name AS user_name, a.job_id, j.title AS job_title FROM applications a JOIN users u ON a.user_id = u.id JOIN jobs j ON a.job_id = j.id'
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

const getById = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!isUuid(id)) {
      throw new NotFoundError('Application not found');
    }
    const result = await pool.query(
      'SELECT a.id, a.status, a.user_id, u.name AS user_name, a.job_id, j.title AS job_title FROM applications a JOIN users u ON a.user_id = u.id JOIN jobs j ON a.job_id = j.id WHERE a.id = $1',
      [id]
    );

    if (!result.rowCount) {
      throw new NotFoundError('Application not found');
    }

    return res.json({
      status: 'success',
      data: result.rows[0],
    });
  } catch (error) {
    return next(error);
  }
};

const getByUserId = async (req, res, next) => {
  try {
    const { userId } = req.params;
    if (!isUuid(userId)) {
      return res.json({
        status: 'success',
        data: {
          applications: [],
        },
      });
    }
    const result = await pool.query(
      'SELECT a.id, a.status, a.user_id, u.name AS user_name, a.job_id, j.title AS job_title FROM applications a JOIN users u ON a.user_id = u.id JOIN jobs j ON a.job_id = j.id WHERE a.user_id = $1',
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

const getByJobId = async (req, res, next) => {
  try {
    const { jobId } = req.params;
    if (!isUuid(jobId)) {
      return res.json({
        status: 'success',
        data: {
          applications: [],
        },
      });
    }
    const result = await pool.query(
      'SELECT a.id, a.status, a.user_id, u.name AS user_name, a.job_id, j.title AS job_title FROM applications a JOIN users u ON a.user_id = u.id JOIN jobs j ON a.job_id = j.id WHERE a.job_id = $1',
      [jobId]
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

const update = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!isUuid(id)) {
      throw new NotFoundError('Application not found');
    }
    const { status } = req.body;

    const result = await pool.query(
      'UPDATE applications SET status = $1 WHERE id = $2 RETURNING *',
      [status, id]
    );

    if (!result.rowCount) {
      throw new NotFoundError('Application not found');
    }

    return res.json({
      status: 'success',
      data: result.rows[0],
    });
  } catch (error) {
    return next(error);
  }
};

const remove = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!isUuid(id)) {
      throw new NotFoundError('Application not found');
    }
    const result = await pool.query(
      'DELETE FROM applications WHERE id = $1 RETURNING id',
      [id]
    );

    if (!result.rowCount) {
      throw new NotFoundError('Application not found');
    }

    return res.json({
      status: 'success',
      message: 'Application deleted',
    });
  } catch (error) {
    return next(error);
  }
};

module.exports = {
  create,
  getAll,
  getById,
  getByUserId,
  getByJobId,
  update,
  remove,
};
