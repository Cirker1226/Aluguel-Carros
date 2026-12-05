const ContratoCredito = require('../models/ContratoCredito');
const Pedido = require('../models/Pedido');

async function cadastrar(req, res) {
    // Regra de negocio: contrato de credito so e concedido por banco
    if (req.session.usuario.tipo !== 'Banco') {
        return res.status(403).json({ erro: 'Apenas bancos podem conceder crédito' });
    }

    const { pedido, valorFinanciado, prazoMeses, situacao } = req.body;
    const pedidoEncontrado = await Pedido.findById(pedido);
    if (!pedidoEncontrado) {
        return res.status(400).json({ erro: 'Pedido não encontrado' });
    }
    if (pedidoEncontrado.status !== 'Aprovado' && pedidoEncontrado.status !== 'Contrato em execução') {
        return res.status(409).json({ erro: 'O pedido precisa estar aprovado' });
    }

    const contrato = await ContratoCredito.create({
        pedido, valorFinanciado, prazoMeses, situacao, banco: req.session.usuario.id,
    });
    res.status(201).json(contrato);
}

async function listar(req, res) {
    const usuario = req.session.usuario;
    const filtro = {};

    if (usuario.perfil === 'cliente') {
        // Cliente ve apenas os contratos dos seus pedidos
        const pedidos = await Pedido.find({ cliente: usuario.id });
        const ids = [];
        for (let i = 0; i < pedidos.length; i++) {
            ids.push(pedidos[i]._id);
        }
        filtro.pedido = { $in: ids };
    }

    const contratos = await ContratoCredito.find(filtro)
        .populate('banco', 'nome')
        .populate({ path: 'pedido', populate: [{ path: 'cliente', select: 'nome' }, { path: 'automovel' }] });
    res.json(contratos);
}

async function editar(req, res) {
    // Cada banco so altera os proprios contratos
    const contrato = await ContratoCredito.findOne({ _id: req.params.id, banco: req.session.usuario.id });
    if (!contrato) {
        return res.status(404).json({ erro: 'Contrato não encontrado' });
    }
    if (contrato.situacao === 'Cancelado') {
        return res.status(409).json({ erro: 'Contrato cancelado não pode ser alterado' });
    }

    const { valorFinanciado, prazoMeses, situacao } = req.body;
    contrato.valorFinanciado = valorFinanciado;
    contrato.prazoMeses = prazoMeses;
    contrato.situacao = situacao;
    await contrato.save();
    res.json(contrato);
}

async function excluir(req, res) {
    const contrato = await ContratoCredito.findOneAndDelete({ _id: req.params.id, banco: req.session.usuario.id });
    if (!contrato) {
        return res.status(404).json({ erro: 'Contrato não encontrado' });
    }
    res.json({ mensagem: 'Contrato excluído' });
}

module.exports = { cadastrar, listar, editar, excluir };
