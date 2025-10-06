const { DataTypes } = require('sequelize');
const sequelize = require('../config/database'); 

const Usuario = sequelize.define('Usuario', {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    },
    email: {
        type: DataTypes.STRING,
        allowNull: false, 
        unique: true, 
    },
    senha: {
        type: DataTypes.STRING(128), // Tamanho correto para o hash do bcrypt
        allowNull: false,
    },
    telefone: {
        type: DataTypes.STRING(20), 
        allowNull: false,
    },
}, {
    tableName: 'usuarios', 
    timestamps: true
});

module.exports = Usuario;