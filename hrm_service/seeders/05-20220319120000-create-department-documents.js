'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.bulkInsert('department_documents', [
      {
        departmentId: 1,
        documentLink: 'https://example.com/document1.pdf',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      // Add more data as needed
    ], {});
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.bulkDelete('department_documents', null, {});
  }
};
