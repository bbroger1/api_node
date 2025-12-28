const { DataTypes } = require("sequelize");
const db = require("../config/db");

const Fornecedor = db.define(
  "fornecedores",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    nome_fantasia: { type: DataTypes.STRING, allowNull: false },
    razao_social: { type: DataTypes.STRING, allowNull: false },
    cnpj: { type: DataTypes.STRING, allowNull: false, unique: true },
    email: { type: DataTypes.STRING, allowNull: false },
    telefone: { type: DataTypes.STRING, allowNull: false },
    usuario_id: { type: DataTypes.INTEGER, allowNull: false },
  },
  {
    schema: "api_node",
    underscored: true,
    tableName: "fornecedores",
  }
);

module.exports = Fornecedor;
