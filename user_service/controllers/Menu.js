// UserController.js
const { createMenu, getMenu, deleteNode, updateNode } = require('../services/menu.services');
// const  {createGRPCClient } = require('../services/createGRPCClient');
// const { promisify } = require('util');

async function Authenzation(token) {
    // console.log('data',data)
    return executeGRPCClientMethod('auth', 'AuthencationService', 'user_service:50053', 'ValidateToken', {token : token});
  }


async function CreateMenu(call, callback) {
    try {
        const { title, parentId } = call.request;
        const menu = await createMenu(title, parentId);

        callback(null, { id: menu.id, title: menu.title });

    } catch (error) {
        console.error('Error creating User:', error);
        callback(error);
    }
}


async function GetMenu(call, callback) {
    try {
        // const { parentId } = call.request;
        console.log('call.request',call.metadata)

        const token = call.metadata.get('authorization')[0];

        console.log('token',token)

        // const authorizationToken = metadata['authorization'];
        // console.log('authorizationToken',authorizationToken)
        const menu = await getMenu(token);

        callback(null, { menus: menu });
    } catch (error) {
        console.error('Error creating User:', error);
        callback(error);
    }
}



async function UpdateMenu(call, callback) {
    const { parentId } = call.request;
    const menu = await updateNode(parentId);
    callback(null, {menu});
}

async function DeleteMenu(call, callback) {
    const { parentId } = call.request;
    const menu = await deleteNode(parentId);
    callback(null, {menu});
}

// async function InsertMenu(call, callback) {
//     const { title,parentId } = call.request;
//     const menu = await insertNode(title,parentId);
//     callback(null, {menu});
// }


module.exports = {
    CreateMenu,
    GetMenu,
    UpdateMenu,
    DeleteMenu
};
