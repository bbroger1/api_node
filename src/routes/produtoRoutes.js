const express = require("express");
const router = express.Router();
const ProdutoController = require("../controllers/ProdutoController");
const authMiddleware = require("../middlewares/auth");
const validador = require("../middlewares/validacao");
const { produtoSchema } = require("../validators/ProdutoValidator");

// Rotas
router.get("/", ProdutoController.listar); // Qualquer um pode ver
router.post(
  "/",
  authMiddleware,
  validador(produtoSchema),
  ProdutoController.criar
); // Só logado cria
router.put(
  "/:id",
  authMiddleware,
  validador(produtoSchema),
  ProdutoController.atualizar
); // Só logado edita
router.delete("/:id", authMiddleware, ProdutoController.deletar); // Só logado deleta

module.exports = router;
