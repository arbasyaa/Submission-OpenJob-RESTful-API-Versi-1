const { randomBytes } = require('crypto');

const isUuid = (value) => typeof value === 'string' && value.trim().length > 0;

const generateId = (prefix) => `${prefix}-${randomBytes(12).toString('base64url')}`;

module.exports = { isUuid, generateId };
