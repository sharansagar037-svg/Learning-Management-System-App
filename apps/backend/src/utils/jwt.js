const jwt = require('jsonwebtoken');
const { jwtSecret, jwtExpires } = require('../config/env');

function signAccessToken(payload) {
  return jwt.sign(payload, jwtSecret, { expiresIn: jwtExpires });
}

function verifyAccessToken(token) {
  return jwt.verify(token, jwtSecret);
}

module.exports = { signAccessToken, verifyAccessToken };
