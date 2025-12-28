const Joi = require("joi");

const produtoSchema = Joi.object({
  nome: Joi.string().min(2).max(100).required(),
  preco: Joi.number().positive().required(),
  descricao: Joi.string().min(10).max(500).required(),
  fornecedor_id: Joi.number().integer().required(), // Agora obrigatório devido ao relacionamento
});

module.exports = { produtoSchema };
