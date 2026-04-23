
const { DataTypes } = require('sequelize');
const sequelize = require('../config');

const Pagamento = sequelize.define('pagamento', {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },
    pedido_id: {
        type: DataTypes.UUID,
        allowNull: false
    },
    metodo: {
        type: DataTypes.ENUM('cartao_credito', 'pix', 'dinheiro', 'pontos'),
        allowNull: false
    },
    valor: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false
    },
    situacao: {
        type: DataTypes.ENUM('pendente', 'aprovado', 'rejeitado'),
        allowNull: false,
        defaultValue: 'pendente'
    }
}, {
    tableName: 'pagamentos',
    timestamps: true,
    indexes: [
        {
            fields: ['pedido_id']
        }
    ]
});

module.exports = Pagamento;