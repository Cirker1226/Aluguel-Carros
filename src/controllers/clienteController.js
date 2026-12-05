const bcrypt = require('bcryptjs');
const Cliente = require('../models/Cliente');
const Agente = require('../models/Agente');
const Pedido = require('../models/Pedido');
const Automovel = require('../models/Automovel');

// Cliente so mexe no proprio cadastro
function ehOutroCliente(req) {
    const usuario = req.session.usuario;
    return usuario.perfil === 'cliente' && usuario.id !== req.params.id;
}

async function cadastrar(req, res) {
    const { nome, cpf, rg, endereco, profissao, vinculos, email, senha } = req.body;

    if (typeof email !== 'string' || typeof senha !== 'string' || senha.length < 6) {
        return res.status(400).json({ erro: 'Informe e-mail e uma senha com pelo menos 6 caracteres' });
    }
    // O e-mail tambem nao pode estar em uso por um agente
    if (await Agente.exists({ email: email.toLowerCase().trim() })) {
        return res.status(409).json({ erro: 'E-mail já cadastrado' });
    }

    const senhaCriptografada = await bcrypt.hash(senha, 10);
    const cliente = await Cliente.create({ nome, cpf, rg, endereco, profissao, vinculos, email, senha: senhaCriptografada });

    res.status(201).json(cliente);
}

async function listar(req, res) {
    const clientes = await Cliente.find();
    res.json(clientes);
}

async function consultar(req, res) {
    if (ehOutroCliente(req)) {
        return res.status(403).json({ erro: 'Você só pode ver o seu cadastro' });
    }

    const cliente = await Cliente.findById(req.params.id);
    if (!cliente) {
        return res.status(404).json({ erro: 'Cliente não encontrado' });
    }
    res.json(cliente);
}

async function editar(req, res) {
    if (req.session.usuario.id !== req.params.id) {
        return res.status(403).json({ erro: 'Você só pode editar o seu cadastro' });
    }

    const cliente = await Cliente.findById(req.params.id);
    if (!cliente) {
        return res.status(404).json({ erro: 'Cliente não encontrado' });
    }

    const { nome, cpf, rg, endereco, profissao, vinculos } = req.body;
    cliente.nome = nome;
    cliente.cpf = cpf;
    cliente.rg = rg;
    cliente.endereco = endereco;
    cliente.profissao = profissao;
    cliente.vinculos = vinculos;
    await cliente.save(); // save() roda as validacoes do model

    res.json(cliente);
}

async function excluir(req, res) {
    if (req.session.usuario.id !== req.params.id) {
        return res.status(403).json({ erro: 'Você só pode excluir o seu cadastro' });
    }

    const temPedido = await Pedido.exists({ cliente: req.params.id });
    const temCarro = await Automovel.exists({ proprietario: req.params.id });
    if (temPedido || temCarro) {
        return res.status(409).json({ erro: 'Não é possível excluir: existem pedidos ou automóveis ligados a você' });
    }

    await Cliente.findByIdAndDelete(req.params.id);
    req.session.destroy(function () {
        res.json({ mensagem: 'Cadastro excluído' });
    });
}

module.exports = { cadastrar, listar, consultar, editar, excluir };
