// Middlewares: rodam antes do controller para conferir quem esta logado

function apenasLogado(req, res, next) {
    if (!req.session.usuario) {
        return res.status(401).json({ erro: 'Faça login para continuar' });
    }
    next();
}

function apenasCliente(req, res, next) {
    if (!req.session.usuario) {
        return res.status(401).json({ erro: 'Faça login para continuar' });
    }
    if (req.session.usuario.perfil !== 'cliente') {
        return res.status(403).json({ erro: 'Apenas clientes podem fazer isso' });
    }
    next();
}

function apenasAgente(req, res, next) {
    if (!req.session.usuario) {
        return res.status(401).json({ erro: 'Faça login para continuar' });
    }
    if (req.session.usuario.perfil !== 'agente') {
        return res.status(403).json({ erro: 'Apenas agentes podem fazer isso' });
    }
    next();
}

module.exports = { apenasLogado, apenasCliente, apenasAgente };
