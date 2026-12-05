// Transforma os erros do banco em respostas que o usuario entende
function tratarErros(erro, req, res, next) {
    if (erro.name === 'ValidationError' || erro.name === 'CastError') {
        return res.status(400).json({ erro: 'Dados inválidos: ' + erro.message });
    }
    if (erro.code === 11000) {
        return res.status(409).json({ erro: 'Já existe um cadastro com esse dado (e-mail, CPF, CNPJ, placa, matrícula ou contrato)' });
    }
    if (erro.name === 'VersionError') {
        return res.status(409).json({ erro: 'O registro mudou enquanto você editava. Atualize a página' });
    }
    if (erro.status === 400) {
        return res.status(400).json({ erro: 'Requisição inválida' });
    }

    console.log(erro);
    res.status(500).json({ erro: 'Erro interno no servidor' });
}

module.exports = tratarErros;
