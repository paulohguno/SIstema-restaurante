
const { DataTypes } = require('sequelize');
const sequelize = require('../config');

const Pedido = sequelize.define('pedido', {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },
    usuario_id: {
        type: DataTypes.UUID,
        allowNull: false
    },
    preco_total: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false,
        defaultValue: 0
    },
    situacao: {
        type: DataTypes.ENUM('pendente', 'pago', 'preparando', 'entregue', 'cancelado'),
        allowNull: false,
        defaultValue: 'pendente'
    }
}, {
    tableName: 'pedidos',
    timestamps: true,
    indexes: [
        {
            fields: ['usuario_id']
        }
    ]
});

module.exports = Pedido;