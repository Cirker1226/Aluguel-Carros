const express = require('express');
const agenteController = require('../controllers/agenteController');
const { apenasLogado, apenasAgente } = require('../middlewares/autenticacao');

const agenteRouter = express.Router();

agenteRouter.get('/', apenasLogado, agenteController.listar);
agenteRouter.post('/', agenteController.cadastrar); // Cadastro e aberto
agenteRouter.get('/:id', apenasLogado, agenteController.consultar);
agenteRouter.put('/:id', apenasAgente, agenteController.editar);
agenteRouter.delete('/:id', apenasAgente, agenteController.excluir);

module.exports = agenteRouter;
