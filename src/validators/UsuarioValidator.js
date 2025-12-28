const Joi = require("joi");

const usuarioSchema = Joi.object({
  nome: Joi.string().min(3).max(100).required(),
  email: Joi.string().email().required(),
  senha: Joi.string().min(6).required(),
  tipo: Joi.string()
    .valid("admin", "administrativo", "vendas", "comprador")
    .required(),
});

const usuarioUpdateSchema = Joi.object({
  nome: Joi.string().min(3).max(100),
  email: Joi.string().email(),
  senha: Joi.string().min(6),
  tipo: Joi.string().valid("admin", "administrativo", "vendas", "comprador"),
});

module.exports = { usuarioSchema, usuarioUpdateSchema };
