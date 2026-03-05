const { fail } = require('../utils/apiResponse');
const { nodeEnv } = require('../config/env');

function notFound(_req, res) {
  return fail(res, 'NOT_FOUND', 'Route not found', 404);
}

function errorHandler(err, _req, res, _next) {
  const rawMessage = err.message || 'Something went wrong';
  const isDbConfigError =
    rawMessage.includes('Environment variable not found: DATABASE_URL') ||
    rawMessage.includes('prisma') ||
    rawMessage.includes('Prisma');

  const statusCode = err.statusCode || 500;
  const code = err.code || 'INTERNAL_SERVER_ERROR';
  const message =
    isDbConfigError && statusCode === 500
      ? 'Database is not configured. Set DATABASE_URL in apps/backend/.env and restart backend.'
      : rawMessage;

  const details = nodeEnv === 'production' ? undefined : err.details;
  return fail(res, code, message, statusCode, details);
}

module.exports = { notFound, errorHandler };
