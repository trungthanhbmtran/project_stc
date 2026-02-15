const sequelize = require('sequelize');
const { Menu, Role } = require('../sequelize');
const { CreateTree } = require('../utils/createTrees');
const jwt = require('jsonwebtoken')

// function convertToHierarchy(nestedSetData, parentId = null) {
//   const hierarchy = [];
//   nestedSetData.forEach(item => {
//     if (item.parentId == parentId) {
//       const children = convertToHierarchy(nestedSetData, item.id);
//       if (children.length > 0) {
//         item.children = children;
//       }
//       hierarchy.push(item);
//     }
//   });
//   // console.log('hierarchy',hierarchy)
//   return hierarchy;
// }

function convertToHierarchy(menus) {
  const menuMap = {};
  const hierarchy = [];

  // 1. Create a map of menus by ID
  menus.forEach(menu => {
    menuMap[menu.id] = menu;
  });

  // 2. Iterate through menus and build hierarchy
  menus.forEach(menu => {
    // 3. Check if menu is already in the hierarchy
    if (!hierarchy.some(item => item.id === menu.id)) {
      // 4. If not, add it to the hierarchy
      if (menu.parentId === null) {
        hierarchy.push(menu);
      } else {
        const parent = menuMap[menu.parentId];
        if (parent.children) {
          parent.children.push(menu);
        } else {
          parent.children = [menu];
        }
      }
    }
  });

  return hierarchy;
}


async function createMenu(title, parentId = null) {
  let parentRight;
  if (parentId) {
    const parentMenu = await Menu.findOne({ where: { id: parentId } });
    parentRight = parentMenu.rgt;
    await Menu.update({ rgt: sequelize.literal('rgt + 2') }, { where: { rgt: { [sequelize.Op.gte]: parentRight } } });
    await Menu.update({ lft: sequelize.literal('lft + 2') }, { where: { lft: { [sequelize.Op.gt]: parentRight } } });
  } else {
    const maxRight = await Menu.max('rgt');
    parentRight = maxRight ? maxRight + 1 : 1;
  }

  const newMenu = await Menu.create({ name: title, lft: parentRight, rgt: parentRight + 1, parentId: parentId });
  // await Role.addMenu(Menu);
  return newMenu;
}

async function getMenu(token = null) {
  // const parent = await Menu.findOne({ where: { id: parentId } });
  // const descendants = await Menu.findAll({
  //   where: {
  //     lft: {
  //       [sequelize.Op.between]: [parent.lft, parent.rgt]
  //     }
  //   },
  //   raw: false // Return instances of model instances
  // });
  // const nestedSetData = await Menu.findAll({raw : true}); // Ensure raw is set to false

  // // const hierarchyData = convertToHierarchy(nestedSetData, parentId); // Chuyển đổi thành cấu trúc phân cấp
  // const hierarchyData = CreateTree(nestedSetData)
  // console.log('hierarchyData',hierarchyData)
  // // const menuItems = JSON.parse(JSON.stringify(hierarchyData));
  // return hierarchyData;
  // const token = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MSwiaWRlbnRpdHljYXJkIjoyNDE0MDQyODEsInJvbGVzIjpbeyJpZCI6MSwibmFtZSI6IkFkbWluIiwiY3JlYXRlZEF0IjoiMjAyNC0wNC0yN1QxNjowMzo1MS4wMDBaIiwidXBkYXRlZEF0IjoiMjAyNC0wNC0yN1QxNjowMzo1MS4wMDBaIiwiVXNlclJvbGVzIjp7ImNyZWF0ZWRBdCI6IjIwMjQtMDUtMzBUMDY6Mzg6MDIuMDAwWiIsInVwZGF0ZWRBdCI6IjIwMjQtMDUtMzBUMDY6Mzg6MDIuMDAwWiIsInJvbGVJZCI6MSwidXNlcklkIjoxfX1dLCJpYXQiOjE3MTcyNjc5NTksImV4cCI6MTcxNzg3Mjc1OX0.1qgHg4KK3kw3w6QL67lj-iHlQkcYstA_TuyF9J379IA'
  const decodedToken = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET); // Replace 'your_secret_key' with your actual secret key

  console.log('decodedToken', decodedToken)
  

  const roleIds = decodedToken.roles.map(role => role.id); // Assuming 'roles' is an array of objects with 'id' property

  // console.log('roleIds', roleIds)

  // Access user information from decoded token
  // const userId = decodedToken.userId; // Assuming 'userId' is a claim in your JWT
  // const roles = decodedToken.roles; // Assuming 'roles' is a claim in your JWT
  const menus = await Menu.findAll({
    include: [
      {
        model: Role,
        where: {
          id: {
            [sequelize.Op.in]: roleIds
          }
        }
      }
    ],

  })

  console.log('menus', menus)

  const responeMenu = convertToHierarchy(menus)
  console.log("responeMenu",responeMenu)
  return responeMenu
}

async function updateNode(nodeId, updatedData) {
  const node = await Menu.findOne({ where: { id: nodeId } });

  if (!node) {
    throw new Error('Node not found');
  }

  // Calculate the width of the node
  const width = node.rgt - node.lft + 1;

  // Update the lft and rgt values of the descendants
  const diff = updatedData.rgt - node.rgt;
  await Menu.update({ lft: sequelize.literal(`lft + ${diff}`), rgt: sequelize.literal(`rgt + ${diff}`) }, { where: { lft: { [sequelize.Op.between]: [node.lft + 1, node.rgt - 1] } } });

  // Update the lft and rgt values of the remaining nodes
  if (diff > 0) {
    await Menu.update({ lft: sequelize.literal(`lft + ${width}`) }, { where: { lft: { [sequelize.Op.between]: [node.rgt, updatedData.rgt] } } });
    await Menu.update({ rgt: sequelize.literal(`rgt + ${width}`) }, { where: { rgt: { [sequelize.Op.between]: [node.rgt, updatedData.rgt] } } });
  } else {
    await Menu.update({ lft: sequelize.literal(`lft - ${width}`) }, { where: { lft: { [sequelize.Op.between]: [updatedData.rgt, node.rgt] } } });
    await Menu.update({ rgt: sequelize.literal(`rgt - ${width}`) }, { where: { rgt: { [sequelize.Op.between]: [updatedData.rgt, node.rgt] } } });
  }

  // Update the node
  await Menu.update(updatedData, { where: { id: nodeId } });
  return 'update success'
}

async function deleteNode(nodeId) {
  // Find the node
  const node = await Menu.findOne({ where: { id: nodeId } });

  if (!node) {
    throw new Error('Node not found');
  }

  // Calculate the width of the node
  const width = node.rgt - node.lft + 1;

  // Delete the node and its descendants
  await Menu.destroy({ where: { lft: { [sequelize.Op.between]: [node.lft, node.rgt] } } });

  // Update the lft and rgt values of the remaining nodes
  await Menu.update({ lft: sequelize.literal(`lft - ${width}`) }, { where: { lft: { [sequelize.Op.gt]: node.rgt } } });
  await Menu.update({ rgt: sequelize.literal(`rgt - ${width}`) }, { where: { rgt: { [sequelize.Op.gt]: node.rgt } } });
  return 'delete success'
}

//   async function insertNode(parentId, newNode) {
//     const parent = await Menu.findOne({ where: { id: parentId } });
//     if (!parent) {
//         throw new Error('Parent node not found');
//     }

//     // Update the existing nodes' lft and rgt values to make room for the new node
//     await Menu.update({ rgt: sequelize.literal('rgt + 2') }, { where: { rgt: { [sequelize.Op.gte]: parent.rgt } } });
//     await Menu.update({ lft: sequelize.literal('lft + 2') }, { where: { lft: { [sequelize.Op.gt]: parent.rgt } } });

//     // Insert the new node
//     newNode.lft = parent.rgt;
//     newNode.rgt = parent.rgt + 1;
//     newNode.depth = parent.depth + 1;
//     await Menu.create(newNode);
//     return 'success'
// }

// Similarly implement createMenuItem, getMenuItem, updateMenu, updateMenuItem, deleteMenu, and deleteMenuItem functions

module.exports = {
  createMenu,
  getMenu,
  updateNode,
  deleteNode
  // Add other functions as needed
};