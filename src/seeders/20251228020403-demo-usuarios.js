"use strict";
const bcrypt = require("bcrypt");

module.exports = {
  up: async (queryInterface, Sequelize) => {
    const senhaHash = await bcrypt.hash("123456", 10);

    return queryInterface.bulkInsert(
      { tableName: "usuarios", schema: "api_node" },
      [
        {
          nome: "Joana Silva (Adm)",
          email: "adm@vendas.com",
          senha: senhaHash,
          tipo: "administrativo",
          created_at: new Date(),
          updated_at: new Date(),
        },
        {
          nome: "Carlos Vendedor",
          email: "vendas@vendas.com",
          senha: senhaHash,
          tipo: "vendas",
          created_at: new Date(),
          updated_at: new Date(),
        },
        {
          nome: "Cliente Exemplo",
          email: "comprador@email.com",
          senha: senhaHash,
          tipo: "comprador",
          created_at: new Date(),
          updated_at: new Date(),
        },
      ],
      {}
    );
  },

  down: (queryInterface, Sequelize) => {
    return queryInterface.bulkDelete(
      { tableName: "usuarios", schema: "api_node" },
      null,
      {}
    );
  },
};
