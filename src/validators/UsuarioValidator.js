const Joi = require("joi");

// Define o schema de validação para registro
const registroSchema = Joi.object({
  nome: Joi.string().min(3).required(),
  email: Joi.string().email().required(),
  senha: Joi.string().min(6).required(),
});