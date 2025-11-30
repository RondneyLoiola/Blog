<h1>Blog Pessoal</h1>
<h3>Um blog pessoal moderno desenvolvido com React no frontend e Node.js no backend, apresentando um design responsivo e funcionalidades completas de gerenciamento de conteúdo.</h3>

<h2>✨ Funcionalidades</h2>
<h3>Frontend (React)</h3>

- Design responsivo e moderno 
- Interface de usuário intuitiva
- Navegação suave entre páginas
- Componentes reutilizáveis
- Integração com API backend

<h3>Backend (Node.js)</h3>

- API RESTful completa
- Autenticação e autorização
- CRUD de posts e categorias
- Banco de dados MongoDB
- Middlewares de segurança

<h2>🛠️ Tecnologias Utilizadas</h2>
<h3>Frontend</h3>

- React - Biblioteca principal
- React Router - Roteamento
- Axios - Cliente HTTP
- TailwindCSS - Estilização
- Outras dependências (ver package.json)

<h3>Backend</h3>

- Node.js - Ambiente de execução
- Express - Framework web
- MongoDB - Banco de dados
- Mongoose - ODM para MongoDB
- JWT - Autenticação
- CORS - Cross-Origin Resource Sharing

<h3>📦 Instalação e Configuração</h3>
Pré-requisitos
Node.js (versão 14 ou superior)

MongoDB (local ou Atlas)

npm ou yarn

1. Clone o repositório
bash
git clone https://github.com/RondneyLoiola/Blog.git
cd Blog
2. Configuração do Backend
bash
cd backend
npm install

# Configure as variáveis de ambiente
cp .env.example .env
# Edite o arquivo .env com suas configurações
Variáveis de ambiente necessárias:

env
PORT=5000
MONGODB_URI=sua_string_de_conexao_mongodb
JWT_SECRET=seu_jwt_secret
3. Configuração do Frontend
bash
cd ../frontend
npm install

# Configure as variáveis de ambiente
cp .env.example .env
# Edite o arquivo .env com a URL da API
4. Execução
bash
# Backend (terminal 1)
cd backend
npm start

# Frontend (terminal 2)
cd frontend
npm start
