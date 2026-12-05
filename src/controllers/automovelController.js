const Automovel = require('../models/Automovel');
const Cliente = require('../models/Cliente');
const Agente = require('../models/Agente');
const Pedido = require('../models/Pedido');

// Regra de negocio: o proprietario precisa existir
async function proprietarioExiste(modelo, id) {
    if (modelo === 'Cliente') {
        return await Cliente.exists({ _id: id });
    }
    if (modelo === 'Agente') {
        return await Agente.exists({ _id: id });
    }
    return false;
}

async function cadastrar(req, res) {
    const { marca, modelo, ano, placa, matricula, foto, proprietarioModelo, proprietario } = req.body;

    if (!proprietario || !(await proprietarioExiste(proprietarioModelo, proprietario))) {
        return res.status(400).json({ erro: 'Proprietário não encontrado' });
    }

    const automovel = await Automovel.create({ marca, modelo, ano, placa, matricula, foto, proprietarioModelo, proprietario });
    res.status(201).json(automovel);
}

async function listar(req, res) {
    // populate troca o id do proprietario pelo nome e tipo dele
    const automoveis = await Automovel.find().populate('proprietario', 'nome tipo');
    res.json(automoveis);
}

async function consultar(req, res) {
    const automovel = await Automovel.findById(req.params.id).populate('proprietario', 'nome tipo');
    if (!automovel) {
        return res.status(404).json({ erro: 'Automóvel não encontrado' });
    }
    res.json(automovel);
}

async function editar(req, res) {
    const automovel = await Automovel.findById(req.params.id);
    if (!automovel) {
        return res.status(404).json({ erro: 'Automóvel não encontrado' });
    }

    const { marca, modelo, ano, placa, matricula, foto, proprietarioModelo, proprietario } = req.body;
    if (!proprietario || !(await proprietarioExiste(proprietarioModelo, proprietario))) {
        return res.status(400).json({ erro: 'Proprietário não encontrado' });
    }

    automovel.marca = marca;
    automovel.modelo = modelo;
    automovel.ano = ano;
    automovel.placa = placa;
    automovel.matricula = matricula;
    automovel.foto = foto;
    automovel.proprietarioModelo = proprietarioModelo;
    automovel.proprietario = proprietario;
    await automovel.save();

    res.json(automovel);
}

async function excluir(req, res) {
    if (await Pedido.exists({ automovel: req.params.id })) {
        return res.status(409).json({ erro: 'Não é possível excluir: existem pedidos para este automóvel' });
    }

    const automovel = await Automovel.findByIdAndDelete(req.params.id);
    if (!automovel) {
        return res.status(404).json({ erro: 'Automóvel não encontrado' });
    }
    res.json({ mensagem: 'Automóvel excluído' });
}

module.exports = { cadastrar, listar, consultar, editar, excluir };
