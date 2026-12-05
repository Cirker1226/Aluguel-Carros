const Pedido = require('../models/Pedido');
const Automovel = require('../models/Automovel');
const ContratoCredito = require('../models/ContratoCredito');

// Busca um pedido que seja do cliente logado
async function buscarPedidoDoCliente(req) {
    return await Pedido.findOne({ _id: req.params.id, cliente: req.session.usuario.id });
}

// Confere o automovel e o periodo. Devolve a mensagem de erro ou null
async function validarDados(automovel, dataInicio, dataFim) {
    if (!automovel || !dataInicio || !dataFim) {
        return 'Informe o automóvel e o período';
    }
    if (new Date(dataFim) < new Date(dataInicio)) {
        return 'A data final não pode ser antes da data inicial';
    }
    if (!(await Automovel.exists({ _id: automovel }))) {
        return 'Automóvel não encontrado';
    }
    return null;
}

async function cadastrar(req, res) {
    const { automovel, dataInicio, dataFim } = req.body;
    const erro = await validarDados(automovel, dataInicio, dataFim);
    if (erro) {
        return res.status(400).json({ erro: erro });
    }

    // O cliente vem da sessao, e o status comeca "Em análise"
    const pedido = await Pedido.create({ cliente: req.session.usuario.id, automovel, dataInicio, dataFim });
    res.status(201).json(pedido);
}

async function listar(req, res) {
    const filtro = {};
    if (req.session.usuario.perfil === 'cliente') {
        filtro.cliente = req.session.usuario.id; // Cliente ve apenas os seus
    }
    if (typeof req.query.status === 'string') {
        filtro.status = req.query.status;
    }

    const pedidos = await Pedido.find(filtro)
        .populate('cliente')
        .populate('automovel')
        .populate('avaliacao.agente', 'nome')
        .sort({ createdAt: -1 });
    res.json(pedidos);
}

async function consultar(req, res) {
    const filtro = { _id: req.params.id };
    if (req.session.usuario.perfil === 'cliente') {
        filtro.cliente = req.session.usuario.id;
    }

    const pedido = await Pedido.findOne(filtro)
        .populate('cliente')
        .populate('automovel')
        .populate('avaliacao.agente', 'nome');
    if (!pedido) {
        return res.status(404).json({ erro: 'Pedido não encontrado' });
    }
    res.json(pedido);
}

async function editar(req, res) {
    const pedido = await buscarPedidoDoCliente(req);
    if (!pedido) {
        return res.status(404).json({ erro: 'Pedido não encontrado' });
    }
    if (pedido.status !== 'Em análise') {
        return res.status(409).json({ erro: 'Só é possível editar pedidos em análise' });
    }

    const { automovel, dataInicio, dataFim } = req.body;
    const erro = await validarDados(automovel, dataInicio, dataFim);
    if (erro) {
        return res.status(400).json({ erro: erro });
    }

    pedido.automovel = automovel;
    pedido.dataInicio = dataInicio;
    pedido.dataFim = dataFim;
    await pedido.save();
    res.json(pedido);
}

async function cancelar(req, res) {
    const pedido = await buscarPedidoDoCliente(req);
    if (!pedido) {
        return res.status(404).json({ erro: 'Pedido não encontrado' });
    }
    if (pedido.status !== 'Em análise' && pedido.status !== 'Aprovado') {
        return res.status(409).json({ erro: 'Este pedido não pode mais ser cancelado' });
    }

    pedido.status = 'Cancelado';
    await pedido.save();
    // Se havia contrato de credito, ele tambem e cancelado
    await ContratoCredito.updateOne({ pedido: pedido._id }, { situacao: 'Cancelado' });
    res.json(pedido);
}

async function avaliar(req, res) {
    const { parecer, observacao } = req.body;
    if (parecer !== 'Aprovado' && parecer !== 'Reprovado') {
        return res.status(400).json({ erro: 'O parecer deve ser Aprovado ou Reprovado' });
    }

    const pedido = await Pedido.findById(req.params.id);
    if (!pedido) {
        return res.status(404).json({ erro: 'Pedido não encontrado' });
    }
    // Pedido cancelado nunca chega a ser aprovado
    if (pedido.status !== 'Em análise') {
        return res.status(409).json({ erro: 'Só é possível avaliar pedidos em análise' });
    }

    pedido.avaliacao = {
        agente: req.session.usuario.id, // Registra quem avaliou
        data: new Date(),
        parecer: parecer,
        observacao: observacao,
    };
    pedido.status = parecer;
    await pedido.save();
    res.json(pedido);
}

async function executar(req, res) {
    const pedido = await Pedido.findById(req.params.id);
    if (!pedido) {
        return res.status(404).json({ erro: 'Pedido não encontrado' });
    }
    if (pedido.status !== 'Aprovado') {
        return res.status(409).json({ erro: 'Só pedidos aprovados podem entrar em execução' });
    }
    if (pedido.avaliacao.agente.toString() !== req.session.usuario.id) {
        return res.status(403).json({ erro: 'Apenas o agente que avaliou pode confirmar o contrato' });
    }

    // O mesmo carro nao pode ter dois contratos em datas que se cruzam
    const conflito = await Pedido.exists({
        automovel: pedido.automovel,
        status: 'Contrato em execução',
        dataInicio: { $lte: pedido.dataFim },
        dataFim: { $gte: pedido.dataInicio },
    });
    if (conflito) {
        return res.status(409).json({ erro: 'Este automóvel já está alugado nesse período' });
    }

    pedido.status = 'Contrato em execução';
    await pedido.save();
    res.json(pedido);
}

module.exports = { cadastrar, listar, consultar, editar, cancelar, avaliar, executar };
