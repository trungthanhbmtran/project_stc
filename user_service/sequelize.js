'use strict';

const { Sequelize } = require('sequelize');
const fs = require('fs');
const path = require('path');
const config = require('./config/config.json');

const env = process.env.NODE_ENV || 'development';
const dbConfig = config[env];

const sequelize = new Sequelize(dbConfig.database, dbConfig.username, dbConfig.password, {
  host: dbConfig.host,
  dialect: dbConfig.dialect,
  logging: false,
  pool: {
    max: 5,
    min: 0,
    acquire: 30000,
    idle: 10000
  },
  timezone: '+00:00',
  charset: 'utf8mb4',
  define: {
    freezeTableName: true
  }
});

const models = {};

// Load models dynamically
const modelsDir = path.join(__dirname, 'models');
// console.log("modelsDir",modelsDir);
fs.readdirSync(modelsDir)
  .filter(file => file.endsWith('.js'))
  .forEach(file => {
    const model = require(path.join(modelsDir, file));
    model.init(sequelize);
    models[model.name] = model;
  });

// Set up associations
Object.values(models)
  .filter(model => typeof model.associate === 'function')
  .forEach(model => model.associate(models));


// Attach Sequelize instances to models
models.sequelize = sequelize;
models.Sequelize = Sequelize;

module.exports = models;
