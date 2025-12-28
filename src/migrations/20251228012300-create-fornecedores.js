"use strict";

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable(
      "fornecedores",
      {
        id: {
          type: Sequelize.INTEGER,
          primaryKey: true,
          autoIncrement: true,
          allowNull: false,
        },
        nome_fantasia: {
          type: Sequelize.STRING,
          allowNull: false,
        },
        razao_social: {
          type: Sequelize.STRING,
          allowNull: false,
        },
        cnpj: {
          type: Sequelize.STRING,
          allowNull: false,
          unique: true,
        },
        email: {
          type: Sequelize.STRING,
          allowNull: false,
        },
        telefone: {
          type: Sequelize.STRING,
          allowNull: false,
        },
        // CAMPO DE AUDITORIA: Quem cadastrou o fornecedor
        usuario_id: {
          type: Sequelize.INTEGER,
          allowNull: false,
          references: {
            model: {
              tableName: "usuarios",
              schema: "api_node",
            },
            key: "id",
          },
          onUpdate: "CASCADE",
          onDelete: "RESTRICT", // Impede deletar um usuário que possui fornecedores vinculados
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
    await queryInterface.dropTable({
      tableName: "fornecedores",
      schema: "api_node",
    });
  },
};
