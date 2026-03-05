const { verifyAccessToken } = require('../utils/jwt');

function authRequired(req, _res, next) {
  const token = req.cookies?.accessToken;

  if (!token) {
    const err = new Error('Authentication required');
    err.statusCode = 401;
    err.code = 'UNAUTHORIZED';
    return next(err);
  }

  try {
    req.user = verifyAccessToken(token);
    return next();
  } catch (_err) {
    const err = new Error('Invalid or expired token');
    err.statusCode = 401;
    err.code = 'UNAUTHORIZED';
    return next(err);
  }
}

module.exports = { authRequired };
