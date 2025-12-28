const Usuario = require("./Usuario");
const Produto = require("./Produto");
const Fornecedor = require("./Fornecedor");

// --- RELACIONAMENTOS ---

// 1. Usuário -> Fornecedor (Quem cadastrou)
Usuario.hasMany(Fornecedor, {
  foreignKey: "usuario_id",
  as: "fornecedores_cadastrados",
});
Fornecedor.belongsTo(Usuario, {
  foreignKey: "usuario_id",
  as: "autor_cadastro",
});

// 2. Fornecedor -> Produto (Relação comercial)
Fornecedor.hasMany(Produto, { foreignKey: "fornecedor_id", as: "produtos" });
Produto.belongsTo(Fornecedor, {
  foreignKey: "fornecedor_id",
  as: "fornecedor",
});

// 3. Usuário -> Produto (Opcional: Trilha de quem cadastrou o produto)
Usuario.hasMany(Produto, {
  foreignKey: "usuario_id",
  as: "produtos_cadastrados",
});
Produto.belongsTo(Usuario, { foreignKey: "usuario_id", as: "autor_produto" });

module.exports = {
  Usuario,
  Produto,
  Fornecedor,
};
