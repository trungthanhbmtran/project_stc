// seeders/20220301120000-demo-users.js
'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    return queryInterface.bulkInsert('User', [
      {
        administrativeUnit: 'Marketing',id_nv : 1,username : 'thanh5593@gmail.com',password : "thanhkute123", roleId : 1, createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        administrativeUnit: 'Engineering',id_nv : 2,username : 'thanh@gmail.com',password : "thanhkute123",roleId : 2, createdAt: new Date(),
        updatedAt: new Date(),
      },
      // Add more user objects as needed
    ]);
  },

  down: async (queryInterface, Sequelize) => {
    return queryInterface.bulkDelete('User', null, {});
  }
};
