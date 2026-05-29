const pool = require('../config/db');
const NotFoundError = require('../errors/NotFoundError');
const { generateId, isUuid } = require('../utils/uuid');

const create = async (req, res, next) => {
  try {
    const {
      company_id,
      category_id,
      title,
      description,
      job_type,
      experience_level,
      location_type,
      location_city,
      salary_min,
      salary_max,
      is_salary_visible,
      status,
    } = req.body;
    const id = generateId('job');

    const isSalaryVisible =
      is_salary_visible !== undefined ? is_salary_visible : true;
    const jobStatus = status || 'open';
    const locationCity = location_city || 'Unknown';
    const salaryMin = salary_min !== undefined ? salary_min : 0;
    const salaryMax = salary_max !== undefined ? salary_max : salaryMin;

    const result = await pool.query(
      'INSERT INTO jobs (id, company_id, category_id, title, description, job_type, experience_level, location_type, location_city, salary_min, salary_max, is_salary_visible, status) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13) RETURNING *',
      [
        id,
        company_id,
        category_id,
        title,
        description,
        job_type,
        experience_level,
        location_type,
        locationCity,
        salaryMin,
        salaryMax,
        isSalaryVisible,
        jobStatus,
      ]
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
    const title = req.query.title;
    const companyName = req.query['company-name'];
    let query =
      'SELECT j.*, c.name AS company_name, cat.name AS category_name FROM jobs j JOIN companies c ON j.company_id = c.id JOIN categories cat ON j.category_id = cat.id';
    const conditions = [];
    const values = [];

    if (title) {
      values.push(`%${title}%`);
      conditions.push(`j.title ILIKE $${values.length}`);
    }

    if (companyName) {
      values.push(`%${companyName}%`);
      conditions.push(`c.name ILIKE $${values.length}`);
    }

    if (conditions.length) {
      query += ` WHERE ${conditions.join(' AND ')}`;
    }

    const result = await pool.query(query, values);

    return res.json({
      status: 'success',
      data: {
        jobs: result.rows,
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
      throw new NotFoundError('Job not found');
    }
    const result = await pool.query(
      'SELECT j.*, c.name AS company_name, cat.name AS category_name FROM jobs j JOIN companies c ON j.company_id = c.id JOIN categories cat ON j.category_id = cat.id WHERE j.id = $1',
      [id]
    );

    if (!result.rowCount) {
      throw new NotFoundError('Job not found');
    }

    return res.json({
      status: 'success',
      data: result.rows[0],
    });
  } catch (error) {
    return next(error);
  }
};

const getByCompanyId = async (req, res, next) => {
  try {
    const { companyId } = req.params;
    if (!isUuid(companyId)) {
      return res.json({
        status: 'success',
        data: {
          jobs: [],
        },
      });
    }
    const result = await pool.query(
      'SELECT j.*, c.name AS company_name, cat.name AS category_name FROM jobs j JOIN companies c ON j.company_id = c.id JOIN categories cat ON j.category_id = cat.id WHERE j.company_id = $1',
      [companyId]
    );

    return res.json({
      status: 'success',
      data: {
        jobs: result.rows,
      },
    });
  } catch (error) {
    return next(error);
  }
};

const getByCategoryId = async (req, res, next) => {
  try {
    const { categoryId } = req.params;
    if (!isUuid(categoryId)) {
      return res.json({
        status: 'success',
        data: {
          jobs: [],
        },
      });
    }
    const result = await pool.query(
      'SELECT j.*, c.name AS company_name, cat.name AS category_name FROM jobs j JOIN companies c ON j.company_id = c.id JOIN categories cat ON j.category_id = cat.id WHERE j.category_id = $1',
      [categoryId]
    );

    return res.json({
      status: 'success',
      data: {
        jobs: result.rows,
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
      throw new NotFoundError('Job not found');
    }
    const existingResult = await pool.query('SELECT * FROM jobs WHERE id = $1', [
      id,
    ]);

    if (!existingResult.rowCount) {
      throw new NotFoundError('Job not found');
    }

    const currentJob = existingResult.rows[0];
    const updatedJob = {
      ...currentJob,
      ...req.body,
    };

    const result = await pool.query(
      'UPDATE jobs SET company_id = $1, category_id = $2, title = $3, description = $4, job_type = $5, experience_level = $6, location_type = $7, location_city = $8, salary_min = $9, salary_max = $10, is_salary_visible = $11, status = $12 WHERE id = $13 RETURNING *',
      [
        updatedJob.company_id,
        updatedJob.category_id,
        updatedJob.title,
        updatedJob.description,
        updatedJob.job_type,
        updatedJob.experience_level,
        updatedJob.location_type,
        updatedJob.location_city,
        updatedJob.salary_min,
        updatedJob.salary_max,
        updatedJob.is_salary_visible,
        updatedJob.status,
        id,
      ]
    );

    if (!result.rowCount) {
      throw new NotFoundError('Job not found');
    }

    return res.json({
      status: 'success',
      message: 'Job updated',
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
      throw new NotFoundError('Job not found');
    }
    const result = await pool.query('DELETE FROM jobs WHERE id = $1 RETURNING id', [
      id,
    ]);

    if (!result.rowCount) {
      throw new NotFoundError('Job not found');
    }

    return res.json({
      status: 'success',
      message: 'Job deleted',
    });
  } catch (error) {
    return next(error);
  }
};

module.exports = {
  create,
  getAll,
  getById,
  getByCompanyId,
  getByCategoryId,
  update,
  remove,
};
