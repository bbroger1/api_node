const express = require("express");
const router = express.Router();
const UsuarioController = require("../controllers/UsuarioController");
const authMiddleware = require("../middlewares/auth");
const validador = require("../middlewares/validacao");
const {
  usuarioSchema,
  usuarioUpdateSchema,
} = require("../validators/UsuarioValidator");

// Rotas Públicas
router.post(
  "/registrar",
  validador(usuarioSchema),
  UsuarioController.registrar
);
router.post("/login", UsuarioController.login);

// Rotas Protegidas
router.post("/logout", authMiddleware, UsuarioController.logout);
router.get("/", authMiddleware, UsuarioController.listar);
router.put(
  "/:id",
  authMiddleware,
  validador(usuarioUpdateSchema),
  UsuarioController.atualizar
);
router.delete("/:id", authMiddleware, UsuarioController.deletar);

module.exports = router;
