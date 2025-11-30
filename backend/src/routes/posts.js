const express = require('express');
const router = express.Router();
const postsController = require('../controllers/postsController');
const auth = require('../middleware/auth');
const { validarCriarPost, validarAtualizarPost } = require('../validators/postValidator');

router.get('/', postsController.listarPosts);
router.get('/meus-posts', auth, postsController.meusPosts);
router.get('/categoria/:categoria', postsController.buscarPorCategoria);
router.get('/:id', postsController.buscarPost);
router.post('/', auth, validarCriarPost, postsController.criarPost);
router.put('/:id', auth, validarAtualizarPost, postsController.atualizarPost);
router.delete('/:id', auth, postsController.deletarPost);

module.exports = router;