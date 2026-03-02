const { DataTypes } = require('sequelize');

module.exports = model;

function model(sequelize) {
    const attributes = {
        name: { type: DataTypes.STRING, allowNull: false },
        roomNumber: { type: DataTypes.STRING, allowNull: false },
        description: { type: DataTypes.STRING, allowNull: true },
        hasProjector: { type: DataTypes.BOOLEAN, defaultValue: false },
        classType: { 
            type: DataTypes.ENUM('Regular', 'Lab', 'Art', 'Computer'), 
            defaultValue: 'Regular' 
        } // From Image
    };

    return sequelize.define('Classroom', attributes);
}