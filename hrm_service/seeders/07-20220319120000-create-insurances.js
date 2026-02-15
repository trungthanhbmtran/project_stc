'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.bulkInsert('insurances', [
      {
        employeeId: 1,
        socialInsuranceNumber: '123456789',
        healthInsuranceNumber: '987654321',
        socialInsuranceStartDate: new Date('2020-01-01'),
        healthInsuranceStartDate: new Date('2020-01-01'),
        socialInsuranceAmount: 100.00,
        healthInsuranceAmount: 50.00,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      // Add more data as needed
    ], {});
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.bulkDelete('insurances', null, {});
  }
};
