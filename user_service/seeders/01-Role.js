// seeders/20220301120000-demo-users.js
'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    return queryInterface.bulkInsert('Role', [
      {
        name: 'Admin', 
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        name: 'Manager', 
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        name: 'Employee', 
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      // Add more roles as needed
    ]);
  },

  down: async (queryInterface, Sequelize) => {
    return queryInterface.bulkDelete('Role', null, {});
  }
};
