const express = require('express');
const automovelController = require('../controllers/automovelController');
const { apenasLogado, apenasAgente } = require('../middlewares/autenticacao');

const automovelRouter = express.Router();

automovelRouter.get('/', apenasLogado, automovelController.listar);
automovelRouter.get('/:id', apenasLogado, automovelController.consultar);
automovelRouter.post('/', apenasAgente, automovelController.cadastrar);
automovelRouter.put('/:id', apenasAgente, automovelController.editar);
automovelRouter.delete('/:id', apenasAgente, automovelController.excluir);

module.exports = automovelRouter;
