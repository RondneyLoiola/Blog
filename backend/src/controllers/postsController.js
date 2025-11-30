const Post = require('../models/Post');

// Listar todos os posts com paginação
exports.listarPosts = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;
    
    const posts = await Post.find()
      .populate('autor', 'nome email')
      .sort({ dataCriacao: -1 })
      .skip(skip)
      .limit(limit);
    
    const total = await Post.countDocuments();
    
    res.json({
      posts,
      paginaAtual: page,
      totalPaginas: Math.ceil(total / limit),
      totalPosts: total
    });
  } catch (erro) {
    res.status(500).json({ erro: erro.message });
  }
};

// Buscar post por ID
exports.buscarPost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id)
      .populate('autor', 'nome email');
    
    if (!post) {
      return res.status(404).json({ erro: 'Post não encontrado' });
    }
    
    res.json(post);
  } catch (erro) {
    res.status(500).json({ erro: erro.message });
  }
};

// Criar novo post
exports.criarPost = async (req, res) => {
  try {
    const { titulo, conteudo, categoria } = req.body;
    
    const post = await Post.create({
      titulo,
      conteudo,
      categoria,
      autor: req.user._id
    });
    
    await post.populate('autor', 'nome email');
    
    res.status(201).json(post);
  } catch (erro) {
    res.status(500).json({ erro: erro.message });
  }
};

// Atualizar post
exports.atualizarPost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    
    if (!post) {
      return res.status(404).json({ erro: 'Post não encontrado' });
    }
    
    // Verificar se o usuário é o autor
    if (post.autor.toString() !== req.user._id.toString()) {
      return res.status(403).json({ erro: 'Você não tem permissão para atualizar este post' });
    }
    
    const { titulo, conteudo, categoria } = req.body;
    
    if (titulo) post.titulo = titulo;
    if (conteudo) post.conteudo = conteudo;
    if (categoria) post.categoria = categoria;
    
    await post.save();
    await post.populate('autor', 'nome email');
    
    res.json(post);
  } catch (erro) {
    res.status(500).json({ erro: erro.message });
  }
};

// Deletar post
exports.deletarPost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    
    if (!post) {
      return res.status(404).json({ erro: 'Post não encontrado' });
    }
    
    // Verificar se o usuário é o autor
    if (post.autor.toString() !== req.user._id.toString()) {
      return res.status(403).json({ erro: 'Você não tem permissão para deletar este post' });
    }
    
    await post.deleteOne();
    
    res.json({ mensagem: 'Post deletado com sucesso' });
  } catch (erro) {
    res.status(500).json({ erro: erro.message });
  }
};

// Buscar posts por categoria
exports.buscarPorCategoria = async (req, res) => {
  try {
    const { categoria } = req.params;
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;
    
    const posts = await Post.find({ 
      categoria: new RegExp(categoria, 'i') 
    })
      .populate('autor', 'nome email')
      .sort({ dataCriacao: -1 })
      .skip(skip)
      .limit(limit);
    
    const total = await Post.countDocuments({ 
      categoria: new RegExp(categoria, 'i') 
    });
    
    res.json({
      posts,
      paginaAtual: page,
      totalPaginas: Math.ceil(total / limit),
      totalPosts: total
    });
  } catch (erro) {
    res.status(500).json({ erro: erro.message });
  }
};

// Buscar posts do usuário logado
exports.meusPosts = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;
    
    const posts = await Post.find({ autor: req.user._id })
      .populate('autor', 'nome email')
      .sort({ dataCriacao: -1 })
      .skip(skip)
      .limit(limit);
    
    const total = await Post.countDocuments({ autor: req.user._id });
    
    res.json({
      posts,
      paginaAtual: page,
      totalPaginas: Math.ceil(total / limit),
      totalPosts: total
    });
  } catch (erro) {
    res.status(500).json({ erro: erro.message });
  }
};