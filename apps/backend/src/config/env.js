const path = require('path');
const dotenv = require('dotenv');

// Load backend-specific env first, then fallback to process-level env values.
dotenv.config({ path: path.resolve(__dirname, '../../.env') });
dotenv.config();

module.exports = {
  port: Number(process.env.PORT || 5000),
  nodeEnv: process.env.NODE_ENV || 'development',
  databaseUrl: process.env.DATABASE_URL,
  jwtSecret: process.env.JWT_ACCESS_SECRET || 'dev_secret',
  jwtExpires: process.env.JWT_ACCESS_EXPIRES || '1d',
  bcryptRounds: Number(process.env.BCRYPT_ROUNDS || 12),
  corsOrigin: process.env.CORS_ORIGIN || 'http://localhost:5173',
  cookieSecure: process.env.COOKIE_SECURE === 'true'
};
