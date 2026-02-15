// models/attendance.js
const { Model, DataTypes } = require('sequelize');

module.exports = class Menu extends Model {
    static init(sequelize) {
        super.init(
            {
                name: {
                    type: DataTypes.STRING,
                    allowNull: false,
                },
                lft: {
                    type: DataTypes.INTEGER,
                    allowNull: false,
                },
                rgt: {
                    type: DataTypes.INTEGER,
                    allowNull: false,
                },
                depth: {
                    type: DataTypes.INTEGER,
                    allowNull: true,
                },
                icon : {
                    type: DataTypes.STRING,
                    allowNull: true,
                },
                url : {
                    type: DataTypes.STRING,
                    allowNull: true,
                },
                parentId : {
                    type: DataTypes.INTEGER,
                    allowNull: true,
                },
                // roleId : {
                //     type: DataTypes.INTEGER,
                //     allowNull: true,
                // }
            },
            {
                sequelize,
                modelName: 'Menu',
                indexes: [
                    {
                        name: 'idx_menu_name',
                        unique: false,
                        fields: ['name']
                    },
                    {
                        name: 'idx_menu_lft_rgt',
                        unique: false,
                        fields: ['lft', 'rgt']
                    }
                ]
            }

            
        );
    }
    static associate(models) {
        this.belongsToMany(models.Role, {
            through: 'RoleMenus', 
            foreignKey: 'menuId',
            otherKey: 'roleId',
        });
      }
};

