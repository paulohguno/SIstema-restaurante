
const { DataTypes } = require('sequelize');
const sequelize = require('../config');

const PremioUsuario = sequelize.define('premio_usuario', {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },
    usuario_id: {
        type: DataTypes.UUID,
        allowNull: false
    },
    premio_id: {
        type: DataTypes.UUID,
        allowNull: false
    },
    resgatado: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: false
    },
    resgatado_em: {
        type: DataTypes.DATE,
        allowNull: true
    }
}, {
    tableName: 'premios_usuario',
    timestamps: true,
    indexes: [
        {
            unique: true,
            fields: ['usuario_id', 'premio_id']
        }
    ]
});

module.exports = PremioUsuario;