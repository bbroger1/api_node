"use strict";
const { fakerPT_BR: faker } = require("@faker-js/faker");

module.exports = {
  up: async (queryInterface, Sequelize) => {
    const produtos = [];

    for (let i = 0; i < 10; i++) {
      produtos.push({
        nome: faker.commerce.productName(),
        preco: parseFloat(faker.commerce.price({ min: 10, max: 1000 })),
        descricao: faker.commerce.productDescription(),
        fornecedor_id: 1,
        usuario_id: 1,
        created_at: new Date(),
        updated_at: new Date(),
      });
    }

    return queryInterface.bulkInsert(
      { tableName: "produtos", schema: "api_node" },
      produtos,
      {}
    );
  },

  down: (queryInterface, Sequelize) => {
    return queryInterface.bulkDelete(
      { tableName: "produtos", schema: "api_node" },
      null,
      {}
    );
  },
};
