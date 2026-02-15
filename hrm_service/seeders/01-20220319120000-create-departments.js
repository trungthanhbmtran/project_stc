'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    // Insert seed data into the department table
    await queryInterface.bulkInsert('department', [
      {
        name: 'Engineering',
        description: 'Department responsible for engineering tasks',
        lft : 0,
        rgt : 3,
        registernumber : 1232,
        incorporationdate : new Date(),
        phone : 32131655,
        email : 'department1@gmail.com',
        headoffice : "1",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        name: 'Sales',
        description: 'Department responsible for sales activities',
        lft : 1,
        rgt : 2,
        registernumber : 1232,
        incorporationdate : new Date(),
        phone : 32131655,
        email : 'department1@gmail.com',
        headoffice : "1",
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
