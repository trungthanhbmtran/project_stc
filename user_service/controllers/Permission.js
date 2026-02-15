// PermissionController.js
const { Permission, Role } = require('../sequelize');
const RabbitMQService = require('../services/rabbitmq_service');

// const permissionQueue = new RabbitMQService('permissions');

async function createPermission(call, callback) {
  try {
    const { name, rolesId = 1, ...rest } = call.request;
    console.log("call.request", call.request);
    
    const [_Permission, created] = await Permission.findOrCreate({
      where: { name },
      defaults: rest,
    });

    const response = {
      created,
      message: created ? 'Permission created successfully' : 'Permission already exists',
      permission: _Permission,
    };

    if (rolesId) {
      const role = await Role.findByPk(rolesId, {
        include: [{ model: Permission, as: 'Permissions' }]
      });

      // console.log("role", role);
      
      if (role) {
        await _Permission.addRole(role);
        const roleWithPermissions = await Role.findByPk(rolesId, {
          include: [{ model: Permission, as: 'Permissions' }]
        });
        // console.log("roleWithPermissions", roleWithPermissions);
        response.role = roleWithPermissions.toJSON();
        // console.log("response.role", response.role);
        await RabbitMQService.sendMessage('roles', response.role);
      } else {
        console.warn(`Role with id ${rolesId} not found`);
      }
    }

    callback(null, response);
  } catch (error) {
    console.error('Error creating Permission:', error);
    callback(error);
  }
}

async function getPermission(call, callback) {
  try {
    const { id } = call.request;
    const _Permission = await Permission.findByPk(id);
    if (!_Permission) {
      return callback(new Error('Permission not found'));
    }
    callback(null, _Permission.toJSON());
  } catch (error) {
    console.error('Error fetching Permission:', error);
    callback(error);
  }
}

async function updatePermission(call, callback) {
  try {
    const { id, name, description } = call.request;
    const _Permission = await Permission.findByPk(id);
    if (!_Permission) {
      return callback(new Error('Permission not found'));
    }
    await _Permission.update({
      name,
      description
    });
    callback(null, _Permission.toJSON());
  } catch (error) {
    console.error('Error updating Permission:', error);
    callback(error);
  }
}

async function deletePermission(call, callback) {
  try {
    const { id } = call.request;
    const _Permission = await Permission.findByPk(id);
    if (!_Permission) {
      return callback(new Error('Permission not found'));
    }
    await _Permission.destroy();
    callback(null, { success: true });
  } catch (error) {
    console.error('Error deleting Permission:', error);
    callback(error);
  }
}

module.exports = {
  createPermission,
  getPermission,
  updatePermission,
  deletePermission
};
