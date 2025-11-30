const express = require('express');
const router = express.Router();
const commentsController = require('../controllers/commentsController');
const auth = require('../middleware/auth');

router.get('/:postId', commentsController.listarComentarios);
router.post('/:postId', auth, commentsController.criarComentario);
router.delete('/:id', auth, commentsController.deletarComentario);

module.exports = router;