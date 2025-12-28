const Usuario = require("../models/Usuario");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

module.exports = {
  async registrar(req, res) {
    try {
      const { nome, email, senha } = req.body;

      // 1. Verificar se o usuário já existe
      const usuarioExiste = await Usuario.findOne({ where: { email } });
      if (usuarioExiste) {
        return res
          .status(400)
          .json({
            error: "Não foi possível concluir o cadastro com esses dados.",
          });
      }

      // 2. Criptografar a senha (salt de 10 é o padrão seguro)
      const senhaHash = await bcrypt.hash(senha, 10);

      // 3. Criar o usuário no banco
      const usuario = await Usuario.create({
        nome,
        email,
        senha: senhaHash,
      });

      // 4. Retornar os dados (sem a senha por segurança!)
      return res.status(201).json({
        id: usuario.id,
        nome: usuario.nome,
        email: usuario.email,
      });
    } catch (error) {
      return res
        .status(500)
        .json({ error: "Erro ao registrar usuário: " + error.message });
    }
  },

  async login(req, res) {
    try {
      const { email, senha } = req.body;

      // 1. Buscar usuário pelo e-mail
      const usuario = await Usuario.findOne({ where: { email } });

      if (!usuario) {
        return res.status(401).json({ error: "Dados incorretos." });
      }

      // 2. Comparar a senha enviada com a senha criptografada no banco
      const senhaValida = await bcrypt.compare(senha, usuario.senha);

      if (!senhaValida) {
        return res.status(401).json({ error: "Dados incorretos." });
      }

      // 3. Gerar o Token JWT
      // O token carrega o ID do usuário e expira em 1 dia
      const token = jwt.sign({ id: usuario.id }, process.env.JWT_SECRET, {
        expiresIn: "1d",
      });

      return res.json({
        usuario: { id: usuario.id, nome: usuario.nome, email: usuario.email },
        token: token,
      });
    } catch (error) {
      return res
        .status(500)
        .json({
          error: "Erro no processamento da requisição: " + error.message,
        });
    }
  },
};
