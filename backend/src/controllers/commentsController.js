const Comment = require('../models/Comment');
const Post = require('../models/Post');

// Listar comentários de um post
exports.listarComentarios = async (req, res) => {
  try {
    const { postId } = req.params;
    
    const comentarios = await Comment.find({ post: postId })
      .populate('autor', 'nome email')
      .sort({ dataCriacao: -1 });
    
    res.json(comentarios);
  } catch (erro) {
    res.status(500).json({ erro: erro.message });
  }
};

// Criar comentário
exports.criarComentario = async (req, res) => {
  try {
    const { postId } = req.params;
    const { conteudo } = req.body;
    
    // Verificar se o post existe
    const post = await Post.findById(postId);
    if (!post) {
      return res.status(404).json({ erro: 'Post não encontrado' });
    }
    
    const comentario = await Comment.create({
      conteudo,
      autor: req.user._id,
      post: postId
    });
    
    await comentario.populate('autor', 'nome email');
    
    res.status(201).json(comentario);
  } catch (erro) {
    res.status(500).json({ erro: erro.message });
  }
};

// Deletar comentário
exports.deletarComentario = async (req, res) => {
  try {
    const { id } = req.params;
    
    const comentario = await Comment.findById(id);
    
    if (!comentario) {
      return res.status(404).json({ erro: 'Comentário não encontrado' });
    }
    
    // Verificar se o usuário é o autor
    if (comentario.autor.toString() !== req.user._id.toString()) {
      return res.status(403).json({ erro: 'Você não tem permissão para deletar este comentário' });
    }
    
    await comentario.deleteOne();
    
    res.json({ mensagem: 'Comentário deletado com sucesso' });
  } catch (erro) {
    res.status(500).json({ erro: erro.message });
  }
};