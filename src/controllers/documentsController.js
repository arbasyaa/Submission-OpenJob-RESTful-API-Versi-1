const fs = require('fs');
const path = require('path');
const pool = require('../config/db');
const InvariantError = require('../errors/InvariantError');
const NotFoundError = require('../errors/NotFoundError');
const { generateId, isUuid } = require('../utils/uuid');

const create = async (req, res, next) => {
  try {
    const file = req.file;

    if (!file) {
      throw new InvariantError('Document file is required');
    }

    const id = generateId('document');

    const result = await pool.query(
      'INSERT INTO documents (id, filename, original_name, mime_type, size) VALUES ($1, $2, $3, $4, $5) RETURNING *',
      [id, file.filename, file.originalname, file.mimetype, file.size]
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
    const result = await pool.query('SELECT * FROM documents');
    return res.json({
      status: 'success',
      data: {
        documents: result.rows,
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
      throw new NotFoundError('Document not found');
    }
    const result = await pool.query('SELECT * FROM documents WHERE id = $1', [id]);

    if (!result.rowCount) {
      throw new NotFoundError('Document not found');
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
      throw new NotFoundError('Document not found');
    }
    const result = await pool.query('SELECT * FROM documents WHERE id = $1', [id]);

    if (!result.rowCount) {
      throw new NotFoundError('Document not found');
    }

    const doc = result.rows[0];

    await pool.query('DELETE FROM documents WHERE id = $1', [id]);

    if (doc.filename) {
      const filePath = path.resolve(process.cwd(), 'uploads', doc.filename);
      await fs.promises.unlink(filePath).catch(() => {});
    }

    return res.json({
      status: 'success',
      message: 'Document deleted',
    });
  } catch (error) {
    return next(error);
  }
};

module.exports = {
  create,
  getAll,
  getById,
  remove,
};
