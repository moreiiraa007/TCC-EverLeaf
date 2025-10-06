// backend/models/Habito.js

const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const Usuario = require('./Usuario'); // Importa o modelo de Usuário

const Habito = sequelize.define('Habito', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
    },
    nome: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    descricao: {
        type: DataTypes.TEXT,
        allowNull: true,
    },
    frequencia: {
        // Ex: 'Diário', 'Semanal', '3 vezes/semana'
        type: DataTypes.STRING, 
        allowNull: false,
    },
    // Chave estrangeira para vincular o hábito ao usuário
    usuarioId: {
        type: DataTypes.INTEGER,
        references: {
            model: Usuario,
            key: 'id'
        },
        allowNull: false,
    }
}, {
    // Garante que o nome da tabela seja Habitos
    tableName: 'Habitos', 
});

// 🟢 Adiciona o relacionamento: Um usuário tem muitos hábitos
Usuario.hasMany(Habito, { foreignKey: 'usuarioId' });
Habito.belongsTo(Usuario, { foreignKey: 'usuarioId' });

module.exports = Habito;