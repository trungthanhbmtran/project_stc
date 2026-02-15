'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.bulkInsert('employment_history', [
      {
        startDate: new Date('2019-01-01'),
        endDate: new Date('2020-01-01'),
        jobTitle: 'Software Developer',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      // Add more data as needed
    ], {});
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.bulkDelete('employment_history', null, {});
  }
};
