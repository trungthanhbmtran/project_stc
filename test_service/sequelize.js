'use strict';
const { Sequelize } = require('sequelize');
const config  = require('./config/config.json')
const env = process.env.NODE_ENV || 'development';
const dbConfig = config[env];

const path = require("path");
const fs = require("fs");
const models = {}
// const seedersDir = path.join(__dirname, 'seeders');


// const sequelize = new Sequelize('admin_systems', 'root', 'mypassword', {
//     host: 'app-mysql',
//     // host: 'localhost',
//     dialect: 'mysql',
//     define: {
//         freezeTableName: true
//     },
//     pool: {
//         max: 5,
//         min: 0,
//         acquire: 30000,
//         idle: 10000
//     },
//     timezone: '+00:00', // Set the timezone for the connection (default: 'local')
//     charset: 'utf8mb4', // Set the character set for the connection (default: 'utf8')
// });

const sequelize = new Sequelize(dbConfig.database, dbConfig.username, dbConfig.password,dbConfig 
//   {
//   host: dbConfig.DB_HOST,
//   // host: 'localhost',
//   dialect: 'mysql',
//   define: {
//       freezeTableName: true
//   },
//   pool: {
//       max: 5,
//       min: 0,
//       acquire: 30000,
//       idle: 10000
//   },
//   timezone: '+00:00', // Set the timezone for the connection (default: 'local')
//   charset: 'utf8mb4', // Set the character set for the connection (default: 'utf8')
// }
);

// const sequelize = new Sequelize(
//   config.database,
//   config.username,
//   config.password,
//   {
//     host: config.host,
//     dialect: 'mysql',
//     define: {
//       freezeTableName: true,
//     },
//     pool: {
//       max: 5,
//       min: 0,
//       acquire: 30000,
//       idle: 10000,
//     },
//     timezone: '+00:00', // Set the timezone for the connection (default: 'local')
//     charset: 'utf8mb4', // Set the character set for the connection (default: 'utf8')
//   }
// );


const modelsDir  = path.join(__dirname, 'models')
fs
  .readdirSync(modelsDir)
  // .filter(file => (file.indexOf('.') !== 0) && (file.slice(-3) === '.js'))
  .filter(file => file.endsWith('.js'))
  .forEach(file => {
    // console.log('file',file)
    const model = require(path.join(__dirname, 'models', file));
    model.init(sequelize)
    models[model.name] = model;
    // console.log('model',model)
    // model.associate(models);  // Call the associate method with the models object
  });

  // Establish associations between models
  Object.values(models).forEach(model => {
    if (model.associate) {
        model.associate(models);
    }
  });

  (async () => {
    try {
      await sequelize.sync({force : false});
      // await sequelize.sync({ force: false,  alter: true}); // Use force: true with caution (drops existing tables)
      console.log('All models were synchronized successfully.');
    } catch (error) {
      console.error('Error connecting to the database or synchronizing models:', error);
      process.exit(1); // Exit the process on failure
    }
  })();
  

  models.sequelize = sequelize;
  models.Sequelize = Sequelize;

  
//   async function syncDatabase() {
//     try {
//         await sequelize.sync({force : false});
//         console.log("Database tables have been synchronized");

//         // const seedersDir = path.join(__dirname, 'seeders');
//         // fs.readdirSync(seedersDir)
//         //     .filter(file => file.endsWith('.js'))
//         //     .forEach(file => {
//         //         const seeder = require(path.join(seedersDir, file));
//         //         seeder.up(sequelize, Sequelize);
//         //         console.log(`Seeder ${file} executed successfully`);
//         //     });
//     } catch (error) {
//         console.error("Error synchronizing database tables and executing seeders:", error);
//     }
// }



// syncDatabase();



  

module.exports = models;

