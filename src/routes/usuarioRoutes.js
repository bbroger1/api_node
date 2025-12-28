const express = require("express");
const router = express.Router();
const UsuarioController = require("../controllers/UsuarioController");

// Importa o middleware de validação
const validador = require("../middlewares/validacao");
const { registroSchema } = require("../validators/UsuarioValidator");
// A validação ocorre ANTES de chegar no Controller
router.post(
  "/registrar",
  validador(registroSchema),
  UsuarioController.registrar
);
router.post("/login", UsuarioController.login);

module.exports = router;