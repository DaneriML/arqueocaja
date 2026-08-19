import DataTypes from 'sequelize';
import sequelize from '../config/database.js';


const registroDiario = sequelize.define('resgistroDiario', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
    },
    fecha: {
        type: DataTypes.DATEONLY,
        defaultValue: DataTypes.NOW
    },
    montoEntregado: {
        type: DataTypes.FLOAT,
        allowNull: false
    },
    montoContado: {
        type: DataTypes.FLOAT,
        allowNull: false
    },
    cuadrado: {
        type: DataTypes.BOOLEAN,
        defaultValue: false
    },
    //desglose de billetes
    b200: { type: DataTypes.INTEGER, defaultValue: 0 },
    b100: { type: DataTypes.INTEGER, defaultValue: 0 },
    b50: { type: DataTypes.INTEGER, defaultValue: 0 },
    b20: { type: DataTypes.INTEGER, defaultValue: 0 },
    b10: { type: DataTypes.INTEGER, defaultValue: 0 },
    b5: { type: DataTypes.INTEGER, defaultValue: 0 },
    b1: { type: DataTypes.INTEGER, defaultValue: 0 }
});

export default registroDiario;

