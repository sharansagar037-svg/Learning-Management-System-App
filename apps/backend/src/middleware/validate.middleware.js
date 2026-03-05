function validate(schema, target = 'body') {
  return (req, _res, next) => {
    const parsed = schema.safeParse(req[target]);
    if (!parsed.success) {
      const err = new Error('Validation failed');
      err.statusCode = 400;
      err.code = 'VALIDATION_ERROR';
      err.details = parsed.error.flatten();
      return next(err);
    }

    req[target] = parsed.data;
    return next();
  };
}

module.exports = validate;
