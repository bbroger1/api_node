const Usuario = require("./Usuario");
const Produto = require("./Produto");
const Fornecedor = require("./Fornecedor");

// Definição de Associações (Relacionamentos)
Fornecedor.hasMany(Produto, { foreignKey: "fornecedor_id", as: "produtos" });
Produto.belongsTo(Fornecedor, {
  foreignKey: "fornecedor_id",
  as: "fornecedor",
});

// Se quiser que o Produto também pertença a um Usuário (quem cadastrou):
Usuario.hasMany(Produto, { foreignKey: 'usuario_id' });
Produto.belongsTo(Usuario, { foreignKey: 'usuario_id' });

module.exports = {
  Usuario,
  Produto,
  Fornecedor,
};
