// seeders/20220301120000-demo-users.js
'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    return queryInterface.bulkInsert('Permission', [
      {
        name: 'View Reports', 
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        name: 'Manage Users', createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        name: 'Create Content', createdAt: new Date(),
        updatedAt: new Date(),
      },
      // Add more permissions as needed
    ]);
  },

  down: async (queryInterface, Sequelize) => {
    return queryInterface.bulkDelete('Permission', null, {});
  }
};
