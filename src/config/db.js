const { Sequelize } = require("sequelize");
require("dotenv").config(); // Carrega as variáveis do .env

const db = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASS,
  {
    host: process.env.DB_HOST,
    dialect: process.env.DB_DIALECT,
    define: {
      schema: process.env.DB_SCHEMA,
      timestamps: true, // Adiciona colunas createdAt e updatedAt automaticamente
      underscored: true, // Transforma camelCase em snake_case (ex: dataCriacao -> data_criacao)
    },
  }
);

module.exports = db;