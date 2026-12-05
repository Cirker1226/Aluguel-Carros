const express = require('express');
const contratoController = require('../controllers/contratoController');
const { apenasLogado, apenasAgente } = require('../middlewares/autenticacao');

const contratoRouter = express.Router();

contratoRouter.get('/', apenasLogado, contratoController.listar);
contratoRouter.post('/', apenasAgente, contratoController.cadastrar);
contratoRouter.put('/:id', apenasAgente, contratoController.editar);
contratoRouter.delete('/:id', apenasAgente, contratoController.excluir);

module.exports = contratoRouter;
