const Joi = require('joi');

const criarPostSchema = Joi.object({
  titulo: Joi.string()
    .min(3)
    .max(200)
    .required()
    .messages({
      'string.empty': 'Título não pode estar vazio',
      'string.min': 'Título deve ter pelo menos 3 caracteres',
      'string.max': 'Título não pode ter mais de 200 caracteres',
      'any.required': 'Título é obrigatório'
    }),
  conteudo: Joi.string()
    .min(10)
    .required()
    .messages({
      'string.empty': 'Conteúdo não pode estar vazio',
      'string.min': 'Conteúdo deve ter pelo menos 10 caracteres',
      'any.required': 'Conteúdo é obrigatório'
    }),
  categoria: Joi.string()
    .optional()
    .default('Geral')
});

const atualizarPostSchema = Joi.object({
  titulo: Joi.string()
    .min(3)
    .max(200)
    .optional(),
  conteudo: Joi.string()
    .min(10)
    .optional(),
  categoria: Joi.string()
    .optional()
});

const validarCriarPost = (req, res, next) => {
  const { error } = criarPostSchema.validate(req.body);
  
  if (error) {
    return res.status(400).json({ 
      erro: error.details[0].message 
    });
  }
  
  next();
};

const validarAtualizarPost = (req, res, next) => {
  const { error } = atualizarPostSchema.validate(req.body);
  
  if (error) {
    return res.status(400).json({ 
      erro: error.details[0].message 
    });
  }
  
  next();
};

module.exports = {
  validarCriarPost,
  validarAtualizarPost
};