const { Router } = require("express");
const router = Router();

const usuarioRoutes = require("./usuarioRoutes");
const produtoRoutes = require("./produtoRoutes");
const fornecedorRoutes = require("./fornecedorRoutes");

router.use("/auth", usuarioRoutes);
router.use("/produtos", produtoRoutes);
router.use("/fornecedores", fornecedorRoutes);

module.exports = router;
