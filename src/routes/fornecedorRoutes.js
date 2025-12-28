const express = require("express");
const router = express.Router();

const FornecedorController = require("../controllers/FornecedorController");
const authMiddleware = require("../middlewares/auth");
const validador = require("../middlewares/validacao");

// Importamos o schema específico
const { fornecedorSchema } = require("../validators/FornecedorValidator");

router.post(
  "/",
  authMiddleware,
  validador(fornecedorSchema),
  FornecedorController.criar
);

router.get("/", authMiddleware, FornecedorController.listar);

module.exports = router;
