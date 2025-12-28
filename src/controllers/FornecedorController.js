const { Fornecedor, Usuario } = require("../models");

module.exports = {
  // CREATE
  async criar(req, res) {
    try {
      const { nome_fantasia, razao_social, cnpj, email, telefone } = req.body;
      const novoFornecedor = await Fornecedor.create({
        nome_fantasia,
        razao_social,
        cnpj,
        email,
        telefone,
        usuario_id: req.usuarioId,
      });
      return res.status(201).json(novoFornecedor);
    } catch (error) {
      return res.status(500).json({ error: "Erro ao cadastrar fornecedor." });
    }
  },

  // READ (Listar todos)
  async listar(req, res) {
    try {
      const fornecedores = await Fornecedor.findAll({
        include: [
          {
            model: Usuario,
            as: "autor_cadastro",
            attributes: ["id", "nome", "tipo"],
          },
        ],
      });
      return res.json(fornecedores);
    } catch (error) {
      return res.status(500).json({ error: "Erro ao listar fornecedores." });
    }
  },

  // READ (Buscar um)
  async buscarPorId(req, res) {
    try {
      const { id } = req.params;
      const fornecedor = await Fornecedor.findByPk(id, {
        include: [
          { model: Usuario, as: "autor_cadastro", attributes: ["nome"] },
        ],
      });
      if (!fornecedor)
        return res.status(404).json({ error: "Fornecedor não encontrado." });
      return res.json(fornecedor);
    } catch (error) {
      return res.status(500).json({ error: "Erro ao buscar fornecedor." });
    }
  },

  // UPDATE
  async atualizar(req, res) {
    try {
      const { id } = req.params;
      const [atualizado] = await Fornecedor.update(req.body, { where: { id } });

      if (!atualizado)
        return res.status(404).json({ error: "Fornecedor não encontrado." });

      return res.json({ message: "Fornecedor atualizado com sucesso." });
    } catch (error) {
      return res.status(500).json({ error: "Erro ao atualizar fornecedor." });
    }
  },

  // DELETE
  async deletar(req, res) {
    try {
      const { id } = req.params;
      const deletado = await Fornecedor.destroy({ where: { id } });

      if (!deletado)
        return res.status(404).json({ error: "Fornecedor não encontrado." });

      return res.json({ message: "Fornecedor removido com sucesso." });
    } catch (error) {
      // Se houver produtos vinculados, o banco impedirá a exclusão devido ao RESTRICT na migration
      return res
        .status(400)
        .json({
          error:
            "Não é possível excluir: existem produtos vinculados a este fornecedor.",
        });
    }
  },
};
