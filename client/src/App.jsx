import { useState, useEffect } from 'react';
import api from './api.js';
import MenuLateral from './components/MenuLateral.jsx';
import Login from './pages/Login.jsx';
import CadastroCliente from './pages/CadastroCliente.jsx';
import CadastroAgente from './pages/CadastroAgente.jsx';
import Clientes from './pages/Clientes.jsx';
import Agentes from './pages/Agentes.jsx';
import Automoveis from './pages/Automoveis.jsx';
import Pedidos from './pages/Pedidos.jsx';
import Contratos from './pages/Contratos.jsx';
import estilos from './styles/app.module.css';

function App() {
    const [usuario, setUsuario] = useState(null);
    const [pagina, setPagina] = useState('login');

    // Ao abrir o site, pergunta ao servidor se ja existe alguem logado
    useEffect(function () {
        async function carregar() {
            try {
                const dados = await api('/eu', 'GET');
                setUsuario(dados);
                setPagina('automoveis');
            } catch (erro) {
                setUsuario(null);
            }
        }
        carregar();
    }, []);

    function entrar(dados) {
        setUsuario(dados);
        setPagina('automoveis');
    }

    function voltarAoLogin() {
        setUsuario(null);
        setPagina('login');
    }

    async function sair() {
        await api('/logout', 'POST');
        voltarAoLogin();
    }

    // Quem nao esta logado so ve login e cadastro
    if (!usuario) {
        let tela = <Login aoEntrar={entrar} />;
        if (pagina === 'cadastroCliente') {
            tela = <CadastroCliente aoTerminar={voltarAoLogin} />;
        }
        if (pagina === 'cadastroAgente') {
            tela = <CadastroAgente aoTerminar={voltarAoLogin} />;
        }

        const itensVisitante = [
            { pagina: 'login', texto: 'Entrar', icone: 'bi-box-arrow-in-right' },
            { pagina: 'cadastroCliente', texto: 'Sou cliente novo', icone: 'bi-person-plus' },
            { pagina: 'cadastroAgente', texto: 'Sou agente novo', icone: 'bi-building-add' },
        ];

        return (
            <div className={estilos.layout}>
                <MenuLateral itens={itensVisitante} atual={pagina} aoEscolher={setPagina} />
                <main className={estilos.conteudo}>{tela}</main>
            </div>
        );
    }

    let tela = <Automoveis usuario={usuario} />;
    if (pagina === 'pedidos') {
        tela = <Pedidos usuario={usuario} />;
    }
    if (pagina === 'contratos') {
        tela = <Contratos usuario={usuario} />;
    }
    if (pagina === 'agentes') {
        tela = <Agentes />;
    }
    if (pagina === 'clientes') {
        tela = <Clientes />;
    }
    if (pagina === 'meuCadastro') {
        if (usuario.perfil === 'cliente') {
            tela = <CadastroCliente id={usuario.id} aoExcluir={voltarAoLogin} />;
        } else {
            tela = <CadastroAgente id={usuario.id} aoExcluir={voltarAoLogin} />;
        }
    }

    // Menu diferente para cada perfil
    const itens = [
        { pagina: 'automoveis', texto: 'Automóveis', icone: 'bi-car-front-fill' },
        { pagina: 'pedidos', texto: 'Pedidos', icone: 'bi-clipboard-check' },
        { pagina: 'contratos', texto: 'Contratos', icone: 'bi-bank' },
        { pagina: 'agentes', texto: 'Agentes', icone: 'bi-briefcase' },
    ];
    if (usuario.perfil === 'agente') {
        itens.push({ pagina: 'clientes', texto: 'Clientes', icone: 'bi-people' });
    }

    return (
        <div className={estilos.layout}>
            <MenuLateral usuario={usuario} itens={itens} atual={pagina} aoEscolher={setPagina} aoSair={sair} />
            <main className={estilos.conteudo}>{tela}</main>
        </div>
    );
}

export default App;
