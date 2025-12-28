const Joi = require("joi");

const fornecedorSchema = Joi.object({
  nome_fantasia: Joi.string().min(3).max(100).required(),
  razao_social: Joi.string().min(3).max(100).required(),
  cnpj: Joi.string().length(14).pattern(/^\d+$/).required(), // Apenas números
  email: Joi.string().email().required(),
  telefone: Joi.string().min(10).max(11).pattern(/^\d+$/).required(),
});

module.exports = { fornecedorSchema };