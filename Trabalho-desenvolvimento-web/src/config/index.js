
const { Sequelize } = require('sequelize');

const sequelize = new Sequelize('restaurante_db', 'usuario', 'senha', {
    host: 'localhost',
    dialect: 'postgres',
    logging: false,
});

module.exports = sequelize;