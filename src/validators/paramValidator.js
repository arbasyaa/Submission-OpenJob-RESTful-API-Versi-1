const Joi = require('joi');

const createParamsSchema = (paramNames) => {
  const shape = {};
  paramNames.forEach((name) => {
    shape[name] = Joi.string().min(1).required();
  });
  return Joi.object(shape);
};

module.exports = { createParamsSchema };
