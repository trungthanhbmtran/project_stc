// seeders/20220301120000-demo-users.js
'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    return queryInterface.bulkInsert('RoleMenus', [
      {
        RoleId: 1,
        MenuId: 1, 
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        RoleId: 1,
        MenuId: 2, 
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        RoleId: 1,
        MenuId: 3, 
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        RoleId: 1,
        MenuId: 4, 
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        RoleId: 1,
        MenuId: 5, 
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        RoleId: 1,
        MenuId: 6, 
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        RoleId: 1,
        MenuId: 7, 
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        RoleId: 2,
        MenuId: 1, 
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        RoleId: 2,
        MenuId: 3, 
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        RoleId: 2,
        MenuId: 3, 
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      
      // Add more roles as needed
    ]);
  },

  down: async (queryInterface, Sequelize) => {
    return queryInterface.bulkDelete('RoleMenus', null, {});
  }
};
