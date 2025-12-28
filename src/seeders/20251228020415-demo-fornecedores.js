"use strict";
const { fakerPT_BR: faker } = require("@faker-js/faker");

module.exports = {
  up: async (queryInterface, Sequelize) => {
    const fornecedores = [];

    for (let i = 0; i < 5; i++) {
      fornecedores.push({
        nome_fantasia: faker.company.name(),
        razao_social: faker.company.name() + " LTDA",
        cnpj: Math.floor(
          Math.random() * 90000000000000 + 10000000000000
        ).toString(),
        email: faker.internet.email(),
        telefone: "119" + Math.floor(10000000 + Math.random() * 90000000),
        usuario_id: 1, // Assume que o admin ou o primeiro user é o ID 1
        created_at: new Date(),
        updated_at: new Date(),
      });
    }

    return queryInterface.bulkInsert(
      { tableName: "fornecedores", schema: "api_node" },
      fornecedores,
      {}
    );
  },

  down: (queryInterface, Sequelize) => {
    return queryInterface.bulkDelete(
      { tableName: "fornecedores", schema: "api_node" },
      null,
      {}
    );
  },
};
