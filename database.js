const { Sequelize } = require('sequelize');

// Certifique-se de que suas credenciais e o nome do banco estão corretos aqui.
const sequelize = new Sequelize('everleaf_db', 'root', '130308Otavio', {
    host: 'localhost', // Mude se for diferente (ex: '127.0.0.1')
    dialect: 'mysql',
    logging: false // Desabilita logs SQL no console (opcional)
});

module.exports = sequelize;
