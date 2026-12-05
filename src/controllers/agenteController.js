const bcrypt = require('bcryptjs');
const Agente = require('../models/Agente');
const Cliente = require('../models/Cliente');
const Pedido = require('../models/Pedido');
const Automovel = require('../models/Automovel');
const ContratoCredito = require('../models/ContratoCredito');

async function cadastrar(req, res) {
    const { nome, cnpj, endereco, tipo, email, senha } = req.body;

    if (typeof email !== 'string' || typeof senha !== 'string' || senha.length < 6) {
        return res.status(400).json({ erro: 'Informe e-mail e uma senha com pelo menos 6 caracteres' });
    }
    if (await Cliente.exists({ email: email.toLowerCase().trim() })) {
        return res.status(409).json({ erro: 'E-mail já cadastrado' });
    }

    const senhaCriptografada = await bcrypt.hash(senha, 10);
    const agente = await Agente.create({ nome, cnpj, endereco, tipo, email, senha: senhaCriptografada });

    res.status(201).json(agente);
}

async function listar(req, res) {
    const agentes = await Agente.find();
    res.json(agentes);
}

async function consultar(req, res) {
    const agente = await Agente.findById(req.params.id);
    if (!agente) {
        return res.status(404).json({ erro: 'Agente não encontrado' });
    }
    res.json(agente);
}

async function editar(req, res) {
    if (req.session.usuario.id !== req.params.id) {
        return res.status(403).json({ erro: 'Você só pode editar o seu cadastro' });
    }

    const agente = await Agente.findById(req.params.id);
    if (!agente) {
        return res.status(404).json({ erro: 'Agente não encontrado' });
    }

    // O tipo nao muda, porque contratos e automoveis dependem dele
    const { nome, cnpj, endereco } = req.body;
    agente.nome = nome;
    agente.cnpj = cnpj;
    agente.endereco = endereco;
    await agente.save();

    res.json(agente);
}

async function excluir(req, res) {
    const id = req.params.id;
    if (req.session.usuario.id !== id) {
        return res.status(403).json({ erro: 'Você só pode excluir o seu cadastro' });
    }

    const temAvaliacao = await Pedido.exists({ 'avaliacao.agente': id });
    const temCarro = await Automovel.exists({ proprietario: id });
    const temContrato = await ContratoCredito.exists({ banco: id });
    if (temAvaliacao || temCarro || temContrato) {
        return res.status(409).json({ erro: 'Não é possível excluir: existem avaliações, automóveis ou contratos ligados a você' });
    }

    await Agente.findByIdAndDelete(id);
    req.session.destroy(function () {
        res.json({ mensagem: 'Cadastro excluído' });
    });
}

module.exports = { cadastrar, listar, consultar, editar, excluir };
