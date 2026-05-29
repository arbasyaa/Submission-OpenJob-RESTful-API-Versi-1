const pool = require('../config/db');
const InvariantError = require('../errors/InvariantError');
const NotFoundError = require('../errors/NotFoundError');
const { generateId, isUuid } = require('../utils/uuid');

const create = async (req, res, next) => {
  try {
    const { name, location, description } = req.body;
    const id = generateId('company');
    const result = await pool.query(
      'INSERT INTO companies (id, name, location, description) VALUES ($1, $2, $3, $4) RETURNING *',
      [id, name, location, description]
    );

    return res.status(201).json({
      status: 'success',
      data: result.rows[0],
    });
  } catch (error) {
    if (error.code === '23505') {
      return next(new InvariantError('Company already exists'));
    }
    return next(error);
  }
};

const getAll = async (req, res, next) => {
  try {
    const result = await pool.query('SELECT * FROM companies');
    return res.json({
      status: 'success',
      data: {
        companies: result.rows,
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
      throw new NotFoundError('Company not found');
    }
    const result = await pool.query('SELECT * FROM companies WHERE id = $1', [
      id,
    ]);

    if (!result.rowCount) {
      throw new NotFoundError('Company not found');
    }

    return res.json({
      status: 'success',
      data: result.rows[0],
    });
  } catch (error) {
    return next(error);
  }
};

const update = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!isUuid(id)) {
      throw new NotFoundError('Company not found');
    }
    const { name, location, description } = req.body;
    const result = await pool.query(
      'UPDATE companies SET name = $1, location = $2, description = $3 WHERE id = $4 RETURNING *',
      [name, location, description, id]
    );

    if (!result.rowCount) {
      throw new NotFoundError('Company not found');
    }

    return res.json({
      status: 'success',
      message: 'Company updated',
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
      throw new NotFoundError('Company not found');
    }
    const result = await pool.query(
      'DELETE FROM companies WHERE id = $1 RETURNING id',
      [id]
    );

    if (!result.rowCount) {
      throw new NotFoundError('Company not found');
    }

    return res.json({
      status: 'success',
      message: 'Company deleted',
    });
  } catch (error) {
    return next(error);
  }
};

module.exports = {
  create,
  getAll,
  getById,
  update,
  remove,
};
