"use strict";

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable(
      "usuarios",
      {
        id: {
          type: Sequelize.INTEGER,
          primaryKey: true,
          autoIncrement: true,
          allowNull: false,
        },
        nome: {
          type: Sequelize.STRING,
          allowNull: false,
        },
        email: {
          type: Sequelize.STRING,
          allowNull: false,
          unique: true,
        },
        senha: {
          type: Sequelize.STRING,
          allowNull: false,
        },
        tipo: {
          type: Sequelize.ENUM(
            "admin",
            "administrativo",
            "vendas",
            "comprador"
          ),
          allowNull: false,
          defaultValue: "comprador",
        },
        created_at: {
          type: Sequelize.DATE,
          allowNull: false,
        },
        updated_at: {
          type: Sequelize.DATE,
          allowNull: false,
        },
      },
      {
        schema: "api_node",
      }
    );
  },

  down: async (queryInterface, Sequelize) => {
    // Ao usar ENUM no Postgres, às vezes é necessário remover o tipo manualmente no down
    await queryInterface.dropTable({
      tableName: "usuarios",
      schema: "api_node",
    });
    await queryInterface.sequelize.query(
      'DROP TYPE IF EXISTS "api_node"."enum_usuarios_tipo";'
    );
  },
};
