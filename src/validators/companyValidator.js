const Joi = require('joi');

const companyCreateSchema = Joi.object({
  name: Joi.string().min(2).max(150).required(),
  location: Joi.string().min(2).max(150).required(),
  description: Joi.string().min(2).required(),
});

const companyUpdateSchema = Joi.object({
  name: Joi.string().min(2).max(150).optional(),
  location: Joi.string().min(2).max(150).optional(),
  description: Joi.string().min(2).optional(),
}).min(1);

module.exports = { companyCreateSchema, companyUpdateSchema };
