const { cookieSecure, nodeEnv } = require('./env');

const cookieOptions = {
  httpOnly: true,
  secure: cookieSecure,
  sameSite: 'lax',
  path: '/',
  maxAge: 24 * 60 * 60 * 1000
};

if (nodeEnv === 'production') {
  cookieOptions.secure = true;
}

module.exports = { cookieOptions };
