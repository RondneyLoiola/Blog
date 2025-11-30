const express = require('express');
const router = express.Router();
const usersController = require('../controllers/usersController');
const auth = require('../middleware/auth');

router.post('/registrar', usersController.registrar);
router.post('/login', usersController.login);
router.get('/perfil', auth, usersController.perfil);

module.exports = router;