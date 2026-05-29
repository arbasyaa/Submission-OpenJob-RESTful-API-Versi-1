const Joi = require('joi');

const jobCreateSchema = Joi.object({
  company_id: Joi.string().min(1).required(),
  category_id: Joi.string().min(1).required(),
  title: Joi.string().min(2).max(200).required(),
  description: Joi.string().min(2).required(),
  job_type: Joi.string().min(2).max(50).required(),
  experience_level: Joi.string().min(2).max(50).required(),
  location_type: Joi.string().min(2).max(50).required(),
  location_city: Joi.string().min(2).max(100).optional(),
  salary_min: Joi.number().integer().min(0).optional(),
  salary_max: Joi.number().integer().min(0).optional(),
  is_salary_visible: Joi.boolean().optional(),
  status: Joi.string().min(2).max(50).optional(),
});

const jobUpdateSchema = Joi.object({
  title: Joi.string().min(2).max(200).required(),
  description: Joi.string().min(2).required(),
  salary_max: Joi.number().integer().min(0).required(),
  company_id: Joi.string().min(1).optional(),
  category_id: Joi.string().min(1).optional(),
  job_type: Joi.string().min(2).max(50).optional(),
  experience_level: Joi.string().min(2).max(50).optional(),
  location_type: Joi.string().min(2).max(50).optional(),
  location_city: Joi.string().min(2).max(100).optional(),
  salary_min: Joi.number().integer().min(0).optional(),
  is_salary_visible: Joi.boolean().optional(),
  status: Joi.string().min(2).max(50).optional(),
});

module.exports = { jobCreateSchema, jobUpdateSchema };
