// Example configuration file
// Copy this to config/config.js and update values as needed

require('dotenv').config();

const config = {
  port: process.env.PORT || 3000,
  nodeEnv: process.env.NODE_ENV || 'development',
  mongodbUri: process.env.MONGODB_URI || 'mongodb://localhost:27017/tradovate_db',
  apiVersion: process.env.API_VERSION || 'v1',
};

module.exports = config;
