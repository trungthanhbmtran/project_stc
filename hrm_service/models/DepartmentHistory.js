const { Model, DataTypes, Op,fn } = require('sequelize');

module.exports = class DepartmentHistory extends Model {
    static init(sequelize) {
        super.init(
            {
                actions: {
                    type: DataTypes.STRING,
                    allowNull: false
                },
                details: {
                    type: DataTypes.STRING,
                    allowNull: false
                },
            },
            {
                sequelize,
                modelName: 'departmentHistories'
            }
        );
    }
    static associate(models) {
        this.belongsTo(models.department, {
            foreignKey: 'id', // Khóa ngoại tham chiếu ID của bộ phận
        });
    }
    // static async getCurrentHistory(departmentId, currentDate) {
    //     return this.findOne({
    //         where: {
    //             departmentId,
    //             startDate: { [Op.lte]: currentDate },
    //             endDate: { [Op.gte]: currentDate }
    //         }
    //     });
    // }
};
