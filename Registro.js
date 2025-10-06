// backend/models/Registro.js

const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const Habito = require('./Habito'); // Importa o modelo Habito

const Registro = sequelize.define('Registro', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
    },
    // Qual hábito foi concluído
    habitoId: {
        type: DataTypes.INTEGER,
        references: {
            model: Habito,
            key: 'id'
        },
        allowNull: false,
    },
    // A data em que foi concluído (apenas data, sem hora)
    dataConclusao: {
        type: DataTypes.DATEONLY,
        allowNull: false,
        defaultValue: DataTypes.NOW
    }
}, {
    tableName: 'Registros',
    // Garante que não é possível registrar o mesmo hábito duas vezes no mesmo dia
    indexes: [
        {
            unique: true,
            fields: ['habitoId', 'dataConclusao']
        }
    ]
});

// Relacionamento: Um hábito tem muitos registros
Habito.hasMany(Registro, { foreignKey: 'habitoId' });
Registro.belongsTo(Habito, { foreignKey: 'habitoId' });

module.exports = Registro;