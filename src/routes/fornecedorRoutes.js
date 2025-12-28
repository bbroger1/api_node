const express = require("express");
const router = express.Router();
const FornecedorController = require("../controllers/FornecedorController");
const authMiddleware = require("../middlewares/auth");
const validador = require("../middlewares/validacao");
const { fornecedorSchema } = require("../validators/FornecedorValidator");

router.get("/", authMiddleware, FornecedorController.listar);
router.get("/:id", authMiddleware, FornecedorController.buscarPorId);
router.post(
  "/",
  authMiddleware,
  validador(fornecedorSchema),
  FornecedorController.criar
);
router.put(
  "/:id",
  authMiddleware,
  validador(fornecedorSchema),
  FornecedorController.atualizar
);
router.delete("/:id", authMiddleware, FornecedorController.deletar);

module.exports = router;
