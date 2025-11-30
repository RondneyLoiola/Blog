require('dotenv').config();
const express = require('express');
const cors = require('cors');
const conectarDB = require('./config/database');

const app = express();
const PORT = process.env.PORT || 3333;

// Conectar ao banco de dados
conectarDB();

// Importar rotas
const postsRoutes = require('./routes/posts');
const usersRoutes = require('./routes/users');
const commentsRoutes = require('./routes/comments');

// Middlewares - CORS DEVE VIR ANTES de express.json()
app.use(cors());
app.use(express.json());

// Rotas
app.get('/', (req, res) => {
  res.json({ 
    mensagem: 'API do Blog funcionando!',
    versao: '2.0',
    endpoints: {
      posts: '/posts',
      users: '/users',
      comments: '/comments'
    }
  });
});

app.use('/posts', postsRoutes);
app.use('/users', usersRoutes);
app.use('/comments', commentsRoutes);

// Tratamento de rotas não encontradas
app.use((req, res) => {
  res.status(404).json({ erro: 'Rota não encontrada' });
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});