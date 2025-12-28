const { Usuario } = require("../models");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

module.exports = {
  // CREATE (Registro)
  async registrar(req, res) {
    try {
      const { nome, email, senha, tipo } = req.body;
      const senhaHash = await bcrypt.hash(senha, 10);
      const usuario = await Usuario.create({
        nome,
        email,
        senha: senhaHash,
        tipo,
      });
      return res
        .status(201)
        .json({ id: usuario.id, nome: usuario.nome, tipo: usuario.tipo });
    } catch (error) {
      console.error(error);
      return res.status(400).json({ error: "Dados inválidos." });
    }
  },

  // LOGIN
  async login(req, res) {
    try {
      const { email, senha } = req.body;
      const usuario = await Usuario.findOne({ where: { email } });
      if (!usuario || !(await bcrypt.compare(senha, usuario.senha))) {
        return res.status(401).json({ error: "Credenciais inválidas." });
      }
      const token = jwt.sign(
        { id: usuario.id, tipo: usuario.tipo },
        process.env.JWT_SECRET,
        { expiresIn: "1d" }
      );
      return res.json({
        usuario: { nome: usuario.nome, tipo: usuario.tipo },
        token,
      });
    } catch (error) {
      return res.status(500).json({ error: "Erro interno." });
    }
  },

  // LOGOUT
  async logout(req, res) {
    // No JWT, o logout é feito principalmente no frontend removendo o token.
    // Aqui confirmamos a operação para o cliente.
    return res.json({
      message: "Logout realizado com sucesso. Descarte o token no cliente.",
    });
  },

  // READ (Listar usuários - ideal apenas para Admins)
  async listar(req, res) {
    try {
      const usuarios = await Usuario.findAll({
        attributes: ["id", "nome", "email", "tipo", "created_at"],
      });
      return res.json(usuarios);
    } catch (error) {
      return res.status(500).json({ error: "Erro ao listar usuários." });
    }
  },

  // UPDATE (Perfil)
  async atualizar(req, res) {
    try {
      const { id } = req.params;
      const { nome, email, senha, tipo } = req.body;

      const dados = { nome, email, tipo };
      if (senha) dados.senha = await bcrypt.hash(senha, 10);

      const [atualizado] = await Usuario.update(dados, { where: { id } });
      if (!atualizado)
        return res.status(404).json({ error: "Usuário não encontrado." });

      return res.json({ message: "Usuário atualizado com sucesso." });
    } catch (error) {
      return res.status(500).json({ error: "Erro ao atualizar usuário." });
    }
  },

  // DELETE
  async deletar(req, res) {
    try {
      const { id } = req.params;
      const deletado = await Usuario.destroy({ where: { id } });
      if (!deletado)
        return res.status(404).json({ error: "Usuário não encontrado." });
      return res.json({ message: "Usuário removido." });
    } catch (error) {
      return res
        .status(400)
        .json({ error: "Erro ao excluir usuário (verifique dependências)." });
    }
  },
};
