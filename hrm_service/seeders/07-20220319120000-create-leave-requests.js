'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.bulkInsert('leaveRequests', [
      {
        employeeId: 1,
        startDate: new Date('2022-01-01'),
        endDate: new Date('2022-01-05'),
        reason: 'Vacation',
        status: 'Pending',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      // Add more data as needed
    ], {});
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.bulkDelete('leaveRequests', null, {});
  }
};
