const Joi = require('joi');

const userCreateSchema = Joi.object({
  name: Joi.string().min(2).max(100).required(),
  email: Joi.string().email().required(),
  password: Joi.string().min(6).max(100).required(),
  role: Joi.string().min(2).max(50).optional(),
});

module.exports = { userCreateSchema };
