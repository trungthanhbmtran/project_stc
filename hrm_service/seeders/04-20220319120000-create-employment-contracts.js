'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.bulkInsert('employment_contracts', [
      {
        employeeId: 1,
        startDate: new Date('2022-01-01'),
        endDate: new Date('2023-01-01'),
        position: 'Software Engineer',
        salary: 50000.00,
        contractType: 'Full-time',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        employeeId: 2,
        startDate: new Date('2022-01-01'),
        endDate: new Date('2023-01-01'),
        position: 'Manager Software Engineer',
        salary: 50000.00,
        contractType: 'Full-time',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      // Add more data as needed
    ], {});
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.bulkDelete('employment_contracts', null, {});
  }
};
