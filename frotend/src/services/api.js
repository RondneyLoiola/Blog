import axios from 'axios';

const API_URL = 'http://localhost:3333';

const api = axios.create({
  baseURL: API_URL,
});

// Interceptor para adicionar token em todas as requisições
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('blog:token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth
export const registrar = (dados) => api.post('/users/registrar', dados);
export const login = (dados) => api.post('/users/login', dados);
export const getPerfil = () => api.get('/users/perfil');

// Posts
export const getPosts = (page = 1, limit = 10) => 
  api.get(`/posts?page=${page}&limit=${limit}`);
export const getPost = (id) => api.get(`/posts/${id}`);
export const criarPost = (dados) => api.post('/posts', dados);
export const atualizarPost = (id, dados) => api.put(`/posts/${id}`, dados);
export const deletarPost = (id) => api.delete(`/posts/${id}`);
export const getMeusPosts = (page = 1) => 
  api.get(`/posts/meus-posts?page=${page}`);
export const getPostsPorCategoria = (categoria, page = 1) => 
  api.get(`/posts/categoria/${categoria}?page=${page}`);

// Comentários
export const getComentarios = (postId) => api.get(`/comments/${postId}`);
export const criarComentario = (postId, dados) => 
  api.post(`/comments/${postId}`, dados); // dados = { conteudo: 'Ola' }
export const deletarComentario = (id) => api.delete(`/comments/${id}`);

export default api;