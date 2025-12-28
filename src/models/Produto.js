const { DataTypes } = require("sequelize");
const db = require("../config/db");

const Produto = db.define(
  "produtos",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    nome: { type: DataTypes.STRING, allowNull: false },
    preco: { type: DataTypes.DOUBLE, allowNull: false },
    descricao: { type: DataTypes.TEXT, allowNull: false },
    fornecedor_id: { type: DataTypes.INTEGER, allowNull: false },
    usuario_id: { type: DataTypes.INTEGER, allowNull: false },
  },
  {
    schema: "api_node",
    underscored: true,
    tableName: "produtos",
  }
);

module.exports = Produto;
