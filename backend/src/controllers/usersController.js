const User = require('../models/User');
const jwt = require('jsonwebtoken');

// Gerar token JWT
const gerarToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: '7d'
  });
};

// Registrar usuário
exports.registrar = async (req, res) => {
  try {
    const { nome, email, senha } = req.body;
    
    // Verificar se usuário já existe
    const usuarioExiste = await User.findOne({ email });
    if (usuarioExiste) {
      return res.status(400).json({ erro: 'Email já cadastrado' });
    }
    
    // Criar usuário
    const user = await User.create({ nome, email, senha });
    
    // Gerar token
    const token = gerarToken(user._id);
    
    res.status(201).json({
      mensagem: 'Usuário criado com sucesso',
      user: {
        id: user._id,
        nome: user.nome,
        email: user.email
      },
      token
    });
  } catch (erro) {
    res.status(500).json({ erro: erro.message });
  }
};

// Login
exports.login = async (req, res) => {
  try {
    const { email, senha } = req.body;
    
    // Verificar se usuário existe
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ erro: 'Email ou senha inválidos' });
    }
    
    // Verificar senha
    const senhaCorreta = await user.compararSenha(senha);
    if (!senhaCorreta) {
      return res.status(401).json({ erro: 'Email ou senha inválidos' });
    }
    
    // Gerar token
    const token = gerarToken(user._id);
    
    res.json({
      mensagem: 'Login realizado com sucesso',
      user: {
        id: user._id,
        nome: user.nome,
        email: user.email
      },
      token
    });
  } catch (erro) {
    res.status(500).json({ erro: erro.message });
  }
};

// Perfil do usuário
exports.perfil = async (req, res) => {
  res.json({
    user: {
      id: req.user._id,
      nome: req.user.nome,
      email: req.user.email,
      dataCriacao: req.user.dataCriacao
    }
  });
};