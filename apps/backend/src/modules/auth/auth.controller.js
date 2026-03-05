const { ok } = require('../../utils/apiResponse');
const authService = require('./auth.service');
const { cookieOptions } = require('../../config/cookie');

async function signup(req, res, next) {
  try {
    const result = await authService.signup(req.body);
    res.cookie('accessToken', result.token, cookieOptions);
    return ok(res, result.user, 'Signup successful', 201);
  } catch (err) {
    return next(err);
  }
}

async function login(req, res, next) {
  try {
    const result = await authService.login(req.body);
    res.cookie('accessToken', result.token, cookieOptions);
    return ok(res, result.user, 'Login successful');
  } catch (err) {
    return next(err);
  }
}

async function logout(_req, res) {
  res.clearCookie('accessToken');
  return ok(res, null, 'Logout successful');
}

async function me(req, res, next) {
  try {
    const user = await authService.me(req.user.id);
    return ok(res, user, 'Current user');
  } catch (err) {
    return next(err);
  }
}

module.exports = { signup, login, logout, me };
