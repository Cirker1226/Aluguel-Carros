const express = require('express');
const authController = require('../controllers/authController');
const { apenasLogado } = require('../middlewares/autenticacao');

const authRouter = express.Router();

authRouter.post('/login', authController.login);
authRouter.post('/logout', authController.logout);
authRouter.get('/eu', apenasLogado, authController.usuarioLogado);

module.exports = authRouter;
