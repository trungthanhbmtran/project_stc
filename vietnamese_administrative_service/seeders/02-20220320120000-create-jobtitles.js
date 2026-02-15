'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    // Insert seed data into the jobTitle table
    await queryInterface.bulkInsert('jobTitle', [
      {
        title: 'Software Engineer',
        description: 'Responsible for developing software applications',
        departmentId: 1, // Assuming the department with ID 1 is Engineering
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        title: 'Sales Manager',
        description: 'Responsible for managing sales team',
        departmentId: 2, // Assuming the department with ID 2 is Sales
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      // Add more seed data as needed
    ]);
  },

  down: async (queryInterface, Sequelize) => {
    // Remove the seed data inserted in the up function
    await queryInterface.bulkDelete('jobTitle', null, {});
  }
};
