const { Produto, Fornecedor, Usuario } = require("../models");

module.exports = {
  async listar(req, res) {
    try {
      const produtos = await Produto.findAll({
        include: [
          {
            model: Fornecedor,
            as: "fornecedor",
            attributes: ["nome_fantasia"],
          },
          { model: Usuario, as: "autor_produto", attributes: ["nome"] },
        ],
      });
      return res.json(produtos);
    } catch (error) {
      return res.status(500).json({ error: "Erro ao buscar produtos." });
    }
  },

  async criar(req, res) {
    try {
      const { nome, preco, descricao, fornecedor_id } = req.body;
      const produto = await Produto.create({
        nome,
        preco,
        descricao,
        fornecedor_id,
        usuario_id: req.usuarioId, // Vem do authMiddleware
      });
      return res.status(201).json(produto);
    } catch (error) {
      console.error(error);
      return res.status(500).json({ error: "Erro ao cadastrar produto." });
    }
  },

  async atualizar(req, res) {
    try {
      const { id } = req.params;
      const { nome, preco, descricao, fornecedor_id } = req.body;

      const [atualizado] = await Produto.update(
        { nome, preco, descricao, fornecedor_id },
        { where: { id } }
      );

      if (!atualizado) {
        return res.status(404).json({ error: "Produto não encontrado." });
      }

      return res.json({ message: "Produto atualizado com sucesso." });
    } catch (error) {
      return res.status(500).json({ error: "Erro ao atualizar produto." });
    }
  },

  async deletar(req, res) {
    try {
      const { id } = req.params;
      const deletado = await Produto.destroy({ where: { id } });

      if (!deletado) {
        return res.status(404).json({ error: "Produto não encontrado." });
      }

      return res.json({ message: "Produto removido." });
    } catch (error) {
      return res.status(500).json({ error: "Erro ao deletar produto." });
    }
  },
};
