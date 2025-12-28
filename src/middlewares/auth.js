const jwt = require("jsonwebtoken");

module.exports = (req, res, next) => {
  const authHeader = req.headers.authorization;

  // 1. Verificar se o header foi enviado
  if (!authHeader) {
    return res.status(401).json({ error: "Token não fornecido." });
  }

  // 2. O formato padrão é "Bearer <token>", vamos separar
  const parts = authHeader.split(" ");

  if (parts.length !== 2) {
    return res.status(401).json({ error: "Token inválido ou expirado." });
  }

  const [scheme, token] = parts;

  // 3. Verificar se a palavra "Bearer" está lá
  if (!/^Bearer$/i.test(scheme)) {
    return res.status(401).json({ error: "Token inválido ou expirado." });
  }

  // 4. Validar o token com a nossa chave secreta
  jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
    if (err) {
      return res.status(401).json({ error: "Token inválido ou expirado." });
    }

    // 5. Se estiver tudo OK, guardamos o ID do utilizador na requisição
    // para que os próximos controllers saibam quem fez a ação
    req.usuarioId = decoded.id;

    return next(); // "Pode passar!"
  });
};
