// Funcao que todas as telas usam para falar com o back-end
async function api(caminho, metodo, dados) {
    const opcoes = { method: metodo };
    if (dados) {
        opcoes.headers = { 'Content-Type': 'application/json' };
        opcoes.body = JSON.stringify(dados);
    }

    const resposta = await fetch('/api' + caminho, opcoes);

    let json;
    try {
        json = await resposta.json();
    } catch (erro) {
        throw new Error('O servidor não respondeu. Confira se o back-end está rodando');
    }

    if (!resposta.ok) {
        throw new Error(json.erro);
    }
    return json;
}

export default api;
