'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.bulkInsert('employment_union_records', [
      {
        employeeId: 1,
        unionJoinDate: new Date('2022-01-01'),
        unionMembershipNumber: '123456',
        unionPosition: 'Member',
        unionFee: 50.00,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      // Add more data as needed
    ], {});
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.bulkDelete('employment_union_records', null, {});
  }
};
