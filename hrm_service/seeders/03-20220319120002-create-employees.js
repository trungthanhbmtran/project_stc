'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    // Insert seed data into the employees table
    await queryInterface.bulkInsert('employee', [
      {
        idpopulation: '123456789',
        phoneNumber: '1234567890',
        name : 'Tran Trung Thanh',
        codeemployee: 1001,
        address: '123 Main St',
        email: 'john.doe@example.com',
        avatar : '',
        departmentId: 1, // Assuming departmentId of Engineering department
        jobTitleId: 1,  // Assuming jobTitleId of Software Engineer job title
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        idpopulation: '987654321',
        phoneNumber: '9876543210',
        name : 'Admin',
        avatar : '',
        codeemployee: 1002,
        address: '456 Elm St',
        email: 'jane.doe@example.com',
        departmentId: 2, // Assuming departmentId of Sales department
        jobTitleId: 2,  // Assuming jobTitleId of Sales Manager job title
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      // Add more seed data as needed
    ]);
  },

  down: async (queryInterface, Sequelize) => {
    // Remove the seed data inserted in the up function
    await queryInterface.bulkDelete('employee', null, {});
  }
};
