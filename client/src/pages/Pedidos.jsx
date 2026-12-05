import { useState, useEffect } from 'react';
import api from '../api.js';
import Tabela from '../components/Tabela.jsx';
import Mensagem from '../components/Mensagem.jsx';
import FormPedido from '../components/FormPedido.jsx';
import FormAvaliacao from '../components/FormAvaliacao.jsx';
import LinhaPedido from '../components/LinhaPedido.jsx';
import estilos from '../styles/pedidos.module.css';

function Pedidos(props) {
    const ehCliente = props.usuario.perfil === 'cliente';

    // O agente comeca vendo os pedidos pendentes
    let filtroInicial = '';
    if (!ehCliente) {
        filtroInicial = 'Em análise';
    }

    const [pedidos, setPedidos] = useState([]);
    const [automoveis, setAutomoveis] = useState([]);
    const [filtro, setFiltro] = useState(filtroInicial);
    const [erro, setErro] = useState('');

    // Formulario do cliente
    const [idEditando, setIdEditando] = useState('');
    const [automovel, setAutomovel] = useState('');
    const [dataInicio, setDataInicio] = useState('');
    const [dataFim, setDataFim] = useState('');

    // Formulario de avaliacao do agente
    const [idAvaliando, setIdAvaliando] = useState('');
    const [parecer, setParecer] = useState('Aprovado');
    const [observacao, setObservacao] = useState('');

    async function carregar() {
        try {
            let caminho = '/pedidos';
            if (filtro) {
                caminho = '/pedidos?status=' + encodeURIComponent(filtro);
            }
            setPedidos(await api(caminho, 'GET'));
            setAutomoveis(await api('/automoveis', 'GET'));
        } catch (e) {
            setErro(e.message);
        }
    }

    // Roda quando a tela abre e quando o filtro muda
    useEffect(function () {
        carregar();
    }, [filtro]);

    function limpar() {
        setIdEditando('');
        setAutomovel('');
        setDataInicio('');
        setDataFim('');
        setIdAvaliando('');
        setParecer('Aprovado');
        setObservacao('');
        setErro('');
    }

    function preencher(pedido) {
        setIdEditando(pedido._id);
        setAutomovel(pedido.automovel._id);
        setDataInicio(pedido.dataInicio.substring(0, 10));
        setDataFim(pedido.dataFim.substring(0, 10));
    }

    // Faz a chamada, limpa os campos e recarrega a lista
    async function enviar(caminho, metodo, dados) {
        try {
            await api(caminho, metodo, dados);
            limpar();
        } catch (e) {
            setErro(e.message);
        }
        carregar();
    }

    function salvarPedido(evento) {
        evento.preventDefault();
        const dados = { automovel, dataInicio, dataFim };
        if (idEditando) {
            enviar('/pedidos/' + idEditando, 'PUT', dados);
        } else {
            enviar('/pedidos', 'POST', dados);
        }
    }

    function salvarAvaliacao(evento) {
        evento.preventDefault();
        enviar('/pedidos/' + idAvaliando + '/avaliacao', 'POST', { parecer, observacao });
    }

    function cancelar(id) {
        if (window.confirm('Cancelar este pedido?')) {
            enviar('/pedidos/' + id + '/cancelar', 'POST');
        }
    }

    function executar(id) {
        enviar('/pedidos/' + id + '/executar', 'POST');
    }

    const linhas = [];
    for (let i = 0; i < pedidos.length; i++) {
        linhas.push(
            <LinhaPedido
                key={pedidos[i]._id}
                pedido={pedidos[i]}
                usuario={props.usuario}
                aoEditar={preencher}
                aoCancelar={cancelar}
                aoAvaliar={setIdAvaliando}
                aoExecutar={executar}
            />
        );
    }

    let formulario = null;
    if (ehCliente) {
        formulario = (
            <FormPedido
                editando={idEditando}
                automoveis={automoveis}
                automovel={automovel} setAutomovel={setAutomovel}
                dataInicio={dataInicio} setDataInicio={setDataInicio}
                dataFim={dataFim} setDataFim={setDataFim}
                aoSalvar={salvarPedido} aoLimpar={limpar}
            />
        );
    } else if (idAvaliando) {
        formulario = (
            <FormAvaliacao
                parecer={parecer} setParecer={setParecer}
                observacao={observacao} setObservacao={setObservacao}
                aoSalvar={salvarAvaliacao} aoFechar={limpar}
            />
        );
    }

    return (
        <div>
            <h2>Pedidos de aluguel</h2>
            {formulario}
            <Mensagem tipo="erro" texto={erro} />
            <label className={estilos.filtro}>Filtrar por status
                <select value={filtro} onChange={function (e) { setFiltro(e.target.value); }}>
                    <option value="">Todos</option>
                    <option value="Em análise">Em análise</option>
                    <option value="Aprovado">Aprovado</option>
                    <option value="Reprovado">Reprovado</option>
                    <option value="Cancelado">Cancelado</option>
                    <option value="Contrato em execução">Contrato em execução</option>
                </select>
            </label>
            <Tabela colunas={['Cliente', 'Automóvel', 'Período', 'Criado em', 'Status', 'Análise', 'Ações']} linhas={linhas} />
        </div>
    );
}

export default Pedidos;
