const { DataTypes } = require("sequelize");
const db = require("../config/db");

const Fornecedor = db.define("fornecedores", {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  nome_fantasia: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  razao_social: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  cnpj: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
  },
  email: {
    type: DataTypes.STRING,
    validate: { isEmail: true },
  },
  telefone: {
    type: DataTypes.STRING,
  },
});

module.exports = Fornecedor;
