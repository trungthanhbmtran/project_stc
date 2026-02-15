// seeders/20220301120000-demo-users.js
'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    return queryInterface.bulkInsert('Resource', [
      {
        name: 'Servers', createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        name: 'Laptops', createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        name: 'Meeting Rooms', createdAt: new Date(),
        updatedAt: new Date()
      },
      // Add more resources as needed
    ]);
  },

  down: async (queryInterface, Sequelize) => {
    return queryInterface.bulkDelete('Resource', null, {});
  }
};
