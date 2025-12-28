const { DataTypes } = require("sequelize");
const db = require("../config/db");

const Usuario = db.define(
  "usuarios",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    nome: { type: DataTypes.STRING, allowNull: false },
    email: { type: DataTypes.STRING, allowNull: false, unique: true },
    senha: { type: DataTypes.STRING, allowNull: false },
    tipo: {
      type: DataTypes.ENUM("admin", "administrativo", "vendas", "comprador"),
      allowNull: false,
      defaultValue: "comprador",
    },
  },
  {
    schema: "api_node", // INDISPENSÁVEL: Indica onde a tabela está
    underscored: true, // Faz o Sequelize procurar por 'created_at' e 'updated_at'
    tableName: "usuarios",
  }
);

module.exports = Usuario;
