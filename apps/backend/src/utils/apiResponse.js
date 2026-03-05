function ok(res, data, message = 'Success', statusCode = 200) {
  return res.status(statusCode).json({ success: true, data, message });
}

function fail(res, code, message, statusCode = 400, details) {
  return res.status(statusCode).json({ success: false, error: { code, message, details } });
}

module.exports = { ok, fail };
