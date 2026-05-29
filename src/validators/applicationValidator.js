const Joi = require('joi');

const applicationCreateSchema = Joi.object({
  job_id: Joi.string().min(1).required(),
});

const applicationUpdateSchema = Joi.object({
  status: Joi.string().valid('pending', 'accepted', 'rejected').required(),
});

module.exports = { applicationCreateSchema, applicationUpdateSchema };
