// backend/config/env.js

require('dotenv').config();

module.exports = {
  PORT: process.env.PORT || 3000,
  DB_HOST: process.env.DB_HOST || 'localhost',
  DB_USER: process.env.DB_USER || 'root',
  DB_PASS: process.env.DB_PASS || '',
  DB_NAME: process.env.DB_NAME || 'sicah1',
  JWT_SECRET: process.env.JWT_SECRET || 'clave-predeterminada',
  JWT_EXPIRATION: process.env.JWT_EXPIRATION || '1h'
};
