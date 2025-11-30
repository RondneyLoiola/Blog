const mongoose = require('mongoose');

const commentSchema = new mongoose.Schema({
  conteudo: {
    type: String,
    required: [true, 'Conteúdo do comentário é obrigatório'],
    maxlength: [500, 'Comentário não pode ter mais de 500 caracteres']
  },
  autor: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  post: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Post',
    required: true
  },
  dataCriacao: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Comment', commentSchema);