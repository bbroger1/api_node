const Produto = require("../models/Produto");

module.exports = {
  // Listar todos (GET)
  async listar(req, res) {
    try {
      const produtos = await Produto.findAll();
      return res.json(produtos);
    } catch (e) {
      return res.status(500).json({ error: "Erro ao buscar produtos." });
    }
  },

  // Criar (POST)
  async criar(req, res) {
    try {
      const { nome, preco, descricao } = req.body;
      const produto = await Produto.create({ nome, preco, descricao });
      return res.status(201).json(produto);
    } catch (e) {
        console.log("Erro salvando produto: ", e);
      return res.status(500).json({ error: "Erro ao salvar produto." });
    }
  },

  // Atualizar (PUT)
  async atualizar(req, res) {
    try {
      const { id } = req.params;
      const { nome, preco, descricao } = req.body;

      const [atualizado] = await Produto.update(
        { nome, preco, descricao },
        { where: { id } }
      );

      if (!atualizado)
        return res.status(404).json({ error: "Produto não encontrado." });

      return res.json({ message: "Produto atualizado com sucesso." });
    } catch (e) {
      return res.status(500).json({ error: "Erro ao atualizar." });
    }
  },

  // Deletar (DELETE)
  async deletar(req, res) {
    try {
      const { id } = req.params;
      const deletado = await Produto.destroy({ where: { id } });

      if (!deletado)
        return res.status(404).json({ error: "Produto não encontrado." });

      return res.json({ message: "Produto removido." });
    } catch (e) {
      return res.status(500).json({ error: "Erro ao deletar." });
    }
  },
};