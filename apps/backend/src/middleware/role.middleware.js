function allowRoles(...roles) {
  return (req, _res, next) => {
    if (!req.user) {
      const err = new Error('Authentication required');
      err.statusCode = 401;
      err.code = 'UNAUTHORIZED';
      return next(err);
    }

    if (!roles.includes(req.user.role)) {
      const err = new Error('Forbidden');
      err.statusCode = 403;
      err.code = 'FORBIDDEN';
      return next(err);
    }

    return next();
  };
}

module.exports = { allowRoles };
