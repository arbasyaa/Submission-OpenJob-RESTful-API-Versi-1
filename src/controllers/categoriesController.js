const pool = require('../config/db');
const InvariantError = require('../errors/InvariantError');
const NotFoundError = require('../errors/NotFoundError');
const { generateId, isUuid } = require('../utils/uuid');

const create = async (req, res, next) => {
  try {
    const { name } = req.body;
    const id = generateId('category');
    const result = await pool.query(
      'INSERT INTO categories (id, name) VALUES ($1, $2) RETURNING *',
      [id, name]
    );

    return res.status(201).json({
      status: 'success',
      data: result.rows[0],
    });
  } catch (error) {
    if (error.code === '23505') {
      const existingCategory = await pool.query(
        'SELECT * FROM categories WHERE name = $1',
        [req.body.name]
      );

      if (existingCategory.rowCount) {
        return res.status(201).json({
          status: 'success',
          data: existingCategory.rows[0],
        });
      }

      return next(new InvariantError('Category already exists'));
    }
    return next(error);
  }
};

const getAll = async (req, res, next) => {
  try {
    const result = await pool.query('SELECT * FROM categories');
    return res.json({
      status: 'success',
      data: {
        categories: result.rows,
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
      throw new NotFoundError('Category not found');
    }
    const result = await pool.query('SELECT * FROM categories WHERE id = $1', [
      id,
    ]);

    if (!result.rowCount) {
      throw new NotFoundError('Category not found');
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
      throw new NotFoundError('Category not found');
    }
    const { name } = req.body;
    const result = await pool.query(
      'UPDATE categories SET name = $1 WHERE id = $2 RETURNING *',
      [name, id]
    );

    if (!result.rowCount) {
      throw new NotFoundError('Category not found');
    }

    return res.json({
      status: 'success',
      message: 'Category updated',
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
      throw new NotFoundError('Category not found');
    }
    const result = await pool.query(
      'DELETE FROM categories WHERE id = $1 RETURNING id',
      [id]
    );

    if (!result.rowCount) {
      throw new NotFoundError('Category not found');
    }

    return res.json({
      status: 'success',
      message: 'Category deleted',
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
