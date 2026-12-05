const express = require('express');
const clienteController = require('../controllers/clienteController');
const { apenasLogado, apenasCliente, apenasAgente } = require('../middlewares/autenticacao');

/* ---------------------------------------------------------------- */

const clienteRouter = express.Router();

/* ---------------------------------------------------------------- */

clienteRouter.get('/', apenasAgente, clienteController.listar);
clienteRouter.post('/', clienteController.cadastrar); // Cadastro e aberto
clienteRouter.get('/:id', apenasLogado, clienteController.consultar);
clienteRouter.put('/:id', apenasCliente, clienteController.editar);
clienteRouter.delete('/:id', apenasCliente, clienteController.excluir);

module.exports = clienteRouter;
