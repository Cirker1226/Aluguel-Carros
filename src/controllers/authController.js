const bcrypt = require('bcryptjs');
const Cliente = require('../models/Cliente');
const Agente = require('../models/Agente');

async function login(req, res, next) {
    const { email, senha } = req.body;

    // Garante que sao textos (evita injecao no MongoDB)
    if (typeof email !== 'string' || typeof senha !== 'string') {
        return res.status(400).json({ erro: 'Informe e-mail e senha' });
    }

    const emailFormatado = email.toLowerCase().trim();
    let perfil = 'cliente';
    let usuario = await Cliente.findOne({ email: emailFormatado });
    if (!usuario) {
        perfil = 'agente';
        usuario = await Agente.findOne({ email: emailFormatado });
    }

    if (!usuario || !(await bcrypt.compare(senha, usuario.senha))) {
        return res.status(401).json({ erro: 'E-mail ou senha incorretos' });
    }

    // Cria uma sessao nova e guarda quem esta logado
    req.session.regenerate(function (erro) {
        if (erro) {
            return next(erro);
        }
        req.session.usuario = { id: usuario.id, nome: usuario.nome, perfil: perfil, tipo: usuario.tipo };
        res.json(req.session.usuario);
    });
}

function logout(req, res) {
    req.session.destroy(function () {
        res.json({ mensagem: 'Você saiu' });
    });
}

function usuarioLogado(req, res) {
    res.json(req.session.usuario);
}

module.exports = { login, logout, usuarioLogado };
