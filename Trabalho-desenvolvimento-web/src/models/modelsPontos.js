
const { DataTypes } = require('sequelize');
const sequelize = require('../config');

const TransacaoPonto = sequelize.define('transacao_ponto', {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },
    usuario_id: {
        type: DataTypes.UUID,
        allowNull: false
    },
    pedido_id: {
        type: DataTypes.UUID,
        allowNull: true
    },
    valor: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    descricao: {
        type: DataTypes.STRING,
        allowNull: false
    }
}, {
    tableName: 'transacoes_pontos',
    timestamps: true,
    updatedAt: false,
    indexes: [
        {
            fields: ['usuario_id']
        },
        {
            fields: ['pedido_id']
        }
    ]
});

module.exports = TransacaoPonto;