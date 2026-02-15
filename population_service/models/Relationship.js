const { Model, DataTypes } = require('sequelize');

module.exports = class Relationship extends Model {
    static init(sequelize) {
      super.init(
        {
          personId: {
            type: DataTypes.INTEGER,
            references: {
              model: 'information', // 'information' refers to table name
              key: 'id',
            },
            allowNull: false
          },
          relatedPersonId: {
            type: DataTypes.INTEGER,
            references: {
              model: 'information', // 'information' refers to table name
              key: 'id',
            },
            allowNull: false
          },
          relationshipType: {
            type: DataTypes.STRING,
            allowNull: false
          }
        },
        {
          sequelize,
          modelName: 'relationship',
        }
      );
    }
  };