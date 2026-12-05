const express = require('express');
const pedidoController = require('../controllers/pedidoController');
const { apenasLogado, apenasCliente, apenasAgente } = require('../middlewares/autenticacao');

const pedidoRouter = express.Router();

pedidoRouter.get('/', apenasLogado, pedidoController.listar);
pedidoRouter.get('/:id', apenasLogado, pedidoController.consultar);
pedidoRouter.post('/', apenasCliente, pedidoController.cadastrar);
pedidoRouter.put('/:id', apenasCliente, pedidoController.editar);
pedidoRouter.post('/:id/cancelar', apenasCliente, pedidoController.cancelar);
pedidoRouter.post('/:id/avaliacao', apenasAgente, pedidoController.avaliar);
pedidoRouter.post('/:id/executar', apenasAgente, pedidoController.executar);

module.exports = pedidoRouter;
