const Fornecedor = require("../models/Fornecedor");

module.exports = {
  // Listar todos (GET)
  async listar(req, res) {
    try {
      const fornecedores = await Fornecedor.findAll();
      return res.json(fornecedores);
    } catch (e) {
      return res.status(500).json({ error: "Erro ao buscar fornecedores." });
    }
  },

  // Criar (POST)
  async criar(req, res) {
    try {
      const { nome, contato, telefone } = req.body;
      const fornecedor = await Fornecedor.create({ nome, contato, telefone });
      return res.status(201).json(fornecedor);
    } catch (e) {
        console.log("Erro salvando fornecedor: ", e);
      return res.status(500).json({ error: "Erro ao salvar fornecedor." });
    }
  },
};
