require("dotenv").config();
const express = require("express");
const db = require("./config/db");
const routes = require("./routes"); // Puxa o index.js das rotas
require("./models"); // Puxa o index.js dos modelos e executa as associações
const rateLimit = require("express-rate-limit");

const app = express();

// 1. Middlewares de Base
app.use(express.json());

// 2. Middlewares de Segurança (Rate Limit)
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  message: { error: "Muitas requisições. Tente novamente mais tarde." },
});
app.use(apiLimiter);

// 3. Rotas
app.use(routes);

// 4. Testar Conexão com o Banco (Sem sincronizar tabelas)
db.authenticate()
  .then(() =>
    console.log(
      "🚀 Conexão com PostgreSQL estabelecida com sucesso via Sequelize."
    )
  )
  .catch((err) => console.error("❌ Erro ao conectar ao banco de dados:", err));

// 5. Middleware de Erro Global (Sempre por último)
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: "Erro interno no servidor." });
});

module.exports = app;
