// seeders/20220301120000-demo-users.js
'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    return queryInterface.bulkInsert('Menu', [
      {
        name: "Bài viết",
        lft: 1,
        rgt: 12,
        depth: 0,
        icon: '<ChevronDoubleRightIcon className="h-6 w-6 text-gray-500" />',
        url: "dashboard/plan",
        createdAt: new Date(),
        updatedAt: new Date(),
        // roleId : 1,
      },
      {
        name: "Thêm bài viết",
        lft: 2,
        rgt: 3,
        depth: 1,
        icon: '<ChevronDoubleRightIcon className="h-6 w-6 text-gray-500" />',
        url: "/post/add",
        createdAt: new Date(),
        updatedAt: new Date(),
        // roleId : 1,
        parentId : 1 
      },
      {
        name: "Quản lý bài viết",
        lft: 4,
        rgt: 5,
        depth: 1,
        icon: '<ChevronDoubleRightIcon className="h-6 w-6 text-gray-500" />',
        url: "/post",
        createdAt: new Date(),
        updatedAt: new Date(),
        // roleId : 1,
        parentId : 1 
      },
      {
        name: "Phiếu trình",
        lft: 6,
        rgt: 11,
        depth: 1,
        icon: '<ChevronDoubleRightIcon className="h-6 w-6 text-gray-500" />',
        url: "dashboard/plan",
        createdAt: new Date(),
        updatedAt: new Date(),
        // roleId : 1,
      },
      {
        name: "HRM",
        lft: 13,
        rgt: 18,
        depth: 0,
        icon: '<ChevronDoubleRightIcon className="h-6 w-6 text-gray-500" />',
        url: "dashboard/plan",
        createdAt: new Date(),
        updatedAt: new Date(),
        // roleId : 2,
      },
      {
        name: "Departments",
        lft: 14,
        rgt: 15,
        depth: 1,
        icon: '<ChevronDoubleRightIcon className="h-6 w-6 text-gray-500" />',
        url: "/missiondepartments",
        createdAt: new Date(),
        updatedAt: new Date(),
        // roleId : 2,
        parentId : 5 
      },
      {
        name: "mandatesdepartments",
        lft: 16,
        rgt: 17,
        depth: 1,
        icon: '<ChevronDoubleRightIcon className="h-6 w-6 text-gray-500" />',
        url: "/mandatesdepartments",
        createdAt: new Date(),
        updatedAt: new Date(),
        // roleId : 2,
        parentId : 5 
      },
    ]
      // Add more menu items as needed
    );
  },

  down: async (queryInterface, Sequelize) => {
    return queryInterface.bulkDelete('Menu', null, {});
  }
};
