'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    // Insert seed data into the department table
    await queryInterface.bulkInsert('department', [
      {
        name: 'Engineering',
        description: 'Department responsible for engineering tasks',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        name: 'Sales',
        description: 'Department responsible for sales activities',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      // Add more seed data as needed
    ]);
  },

  down: async (queryInterface, Sequelize) => {
    // Remove the seed data inserted in the up function
    await queryInterface.bulkDelete('department', null, {});
  }
};
