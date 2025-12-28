module.exports = (schema) => {
  return (req, res, next) => {
    const { error } = schema.validate(req.body, {
      abortEarly: false, // Captura todos os erros de uma vez, não para no primeiro
      stripUnknown: true, // Remove campos enviados que não estão no schema (segurança extra)
    });

    if (error) {
      // Log interno para o desenvolvedor ver o que falhou exatamente
      console.log(
        "Erro de validação:",
        error.details.map((d) => d.message)
      );

      return res.status(400).json({
        error:
          "Os dados enviados são inválidos. Verifique os campos e tente novamente.",
      });
    }
    next();
  };
};
