// RoleController.js
const { Role, Permission, Menu } = require('../sequelize');
const { getPaginatedData } = require('../utils/Paginated');
const RabbitMQService = require('../services/rabbitmq_service');


// const rabbitmq = new RabbitMQService('roles');


async function GetMenusByRoles(call, callback) {
  try {
    const role = await Role.findAll();
    callback(null, { role });
  } catch (error) {
    console.error('Error creating Role:', error);
    callback(error);
  }
};

async function getMenusByRole(call, callback) {
  try {
    const { name } = call.request;
    const role = await Role.findOne({ where: { name: name } });
    console.log('role', role)
    if (!role) throw new Error('Role not found');
    const menus = await role.getMenus();
    console.log("menus", menus)
    callback(null, { menus });
  } catch (error) {
    console.error('Error creating Role:', error);
    callback(error);
  }
};

async function addPermissionToRole(call, callback) {
  try {
    const { roleName, permissionName } = call.request;
    const role = await Role.findOne({ where: { name: roleName } });
    if (!role) throw new Error('Role not found');

    const permission = await Permission.findOne({ where: { name: permissionName } });
    if (!permission) throw new Error('Permission not found');

    await role.addPermission(permission);
    callback(null, role.toJSON());
  } catch (error) {
    console.error('Error creating Role:', error);
    callback(error);
  }
};

async function addMenuToRole(call, callback) {
  try {
    const { roleName, menuName } = call.request;
    const role = await Role.findOne({ where: { name: roleName } });
    if (!role) throw new Error('Role not found');

    const menu = await Menu.findOne({ where: { name: menuName } });
    if (!menu) throw new Error('Menu not found');

    await role.addMenu(menu);
    callback(null, role.toJSON());
  } catch (error) {
    console.error('Error creating Role:', error);
    callback(error);
  }
};

async function createRole(call, callback) {
  try {
    const { name, ...rest } = call.request;
    const [role, created] = await Role.findOrCreate({
      where: { name: name },
      defaults: rest,
    });

    const roleWithPermissions = await role.getPermissions();
    const formattedRole = {
      id: role.id,
      name: role.name,
      permissions: roleWithPermissions.map(permission => ({
        id: permission.id,
        name: permission.name,
        read: permission.read,
        write: permission.write,
        create: permission.create,
        delete: permission.delete
      }))
    };
    console.log("roleWithPermissions", formattedRole)

    RabbitMQService.sendMessage("roles",formattedRole);

    // const convertedRole = {
    //   ...role.toJSON(),
    //   permissions: roleWithPermissions.map(permission => permission.toJSON())
    // };

    const response = {
      created: created,
      message: created ? 'Role created successfully' : 'Role already exists',
      data: role
    };

    // console.log("response", response);
    
    // rabbitmq.sendMessage(convertedRole);

    callback(null, response);
  } catch (error) {
    console.error('Error creating Role:', error);
    callback(error);
  }
}

async function getRole(call, callback) {
  try {
    const { id } = call.request;
    const _Role = await Role.findByPk(id);
    if (!_Role) {
      return callback(new Error('Role not found'));
    }
    callback(null, _Role.toJSON());
  } catch (error) {
    console.error('Error fetching Role:', error);
    callback(error);
  }
}

async function getRoles(call, callback) {
  try {
    // const { id } = call.request;
    const { search, page, pageSize, ...rest } = call.request
    // console.log("")

    // const 

    let condition = { ...rest };

    if (search) {
      const trimmedSearch = search.trim();
      condition[Op.or] = [
        { name: { [Op.like]: `%${trimmedSearch}%` } },
      ];
    }
    const paginatedData = await getPaginatedData(Role,
      {
        page,
        pageSize,
        where: condition,
      });

    // console.log('_Role',paginatedData.data)
    callback(null, paginatedData);
  } catch (error) {
    console.error('Error fetching Role:', error);
    callback(error);
  }
}

async function updateRole(call, callback) {
  try {
    const { id, name, description } = call.request;
    const _Role = await Role.findByPk(id);
    if (!_Role) {
      return callback(new Error('Role not found'));
    }
    await _Role.update({
      name,
      description
    });
    callback(null, _Role.toJSON());
  } catch (error) {
    console.error('Error updating Role:', error);
    callback(error);
  }
}

async function deleteRole(call, callback) {
  try {
    const { id } = call.request;
    const _Role = await Role.findByPk(id);
    if (!_Role) {
      return callback(new Error('Role not found'));
    }
    await _Role.destroy();
    callback(null, { success: true });
  } catch (error) {
    console.error('Error deleting Role:', error);
    callback(error);
  }
}

module.exports = {
  createRole,
  // getRole,
  // getRoles,
  // getMenusByRole,
  // GetMenusByRoles,
  // updateRole,
  // addPermissionToRole,
  // addMenuToRole,
  // deleteRole
};
