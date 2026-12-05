import { useState, useEffect } from 'react';
import api from '../api.js';
import Tabela from '../components/Tabela.jsx';
import Mensagem from '../components/Mensagem.jsx';
import Status from '../components/Status.jsx';
import FormContrato from '../components/FormContrato.jsx';
import estilos from '../styles/contratos.module.css';
import botao from '../styles/botao.module.css';

function Contratos(props) {
    const ehBanco = props.usuario.tipo === 'Banco';

    const [contratos, setContratos] = useState([]);
    const [pedidos, setPedidos] = useState([]);
    const [idEditando, setIdEditando] = useState('');
    const [pedido, setPedido] = useState('');
    const [valorFinanciado, setValorFinanciado] = useState('');
    const [prazoMeses, setPrazoMeses] = useState('');
    const [situacao, setSituacao] = useState('Em análise');
    const [erro, setErro] = useState('');

    async function carregar() {
        try {
            setContratos(await api('/contratos', 'GET'));
            if (ehBanco) {
                setPedidos(await api('/pedidos', 'GET'));
            }
        } catch (e) {
            setErro(e.message);
        }
    }

    useEffect(function () {
        carregar();
    }, []);

    function limpar() {
        setIdEditando('');
        setPedido('');
        setValorFinanciado('');
        setPrazoMeses('');
        setSituacao('Em análise');
        setErro('');
    }

    function preencher(contrato) {
        setIdEditando(contrato._id);
        setPedido(contrato.pedido._id);
        setValorFinanciado(contrato.valorFinanciado);
        setPrazoMeses(contrato.prazoMeses);
        setSituacao(contrato.situacao);
    }

    async function salvar(evento) {
        evento.preventDefault();
        const dados = { pedido, valorFinanciado, prazoMeses, situacao };
        try {
            if (idEditando) {
                await api('/contratos/' + idEditando, 'PUT', dados);
            } else {
                await api('/contratos', 'POST', dados);
            }
            limpar();
            carregar();
        } catch (e) {
            setErro(e.message);
        }
    }

    async function excluir(id) {
        if (!window.confirm('Excluir este contrato?')) {
            return;
        }
        try {
            await api('/contratos/' + id, 'DELETE');
            carregar();
        } catch (e) {
            setErro(e.message);
        }
    }

    const linhas = [];
    for (let i = 0; i < contratos.length; i++) {
        const contrato = contratos[i];
        const botoes = [];
        if (ehBanco && contrato.banco._id === props.usuario.id) {
            botoes.push(<button key="editar" className={botao.secundario + ' ' + botao.pequeno} onClick={function () { preencher(contrato); }}>Editar</button>);
            botoes.push(<button key="excluir" className={botao.secundario + ' ' + botao.pequeno} onClick={function () { excluir(contrato._id); }}>Excluir</button>);
        }
        linhas.push(
            <tr key={contrato._id}>
                <td>{contrato.pedido.cliente.nome}</td>
                <td>{contrato.pedido.automovel.marca} {contrato.pedido.automovel.modelo}</td>
                <td>{contrato.banco.nome}</td>
                <td className={estilos.valor}>R$ {contrato.valorFinanciado}</td>
                <td>{contrato.prazoMeses} meses</td>
                <td><Status texto={contrato.situacao} /></td>
                <td>{botoes}</td>
            </tr>
        );
    }

    let formulario = null;
    if (ehBanco) {
        formulario = (
            <FormContrato
                editando={idEditando !== ''}
                pedidos={pedidos}
                pedido={pedido} setPedido={setPedido}
                valorFinanciado={valorFinanciado} setValorFinanciado={setValorFinanciado}
                prazoMeses={prazoMeses} setPrazoMeses={setPrazoMeses}
                situacao={situacao} setSituacao={setSituacao}
                aoSalvar={salvar} aoLimpar={limpar}
            />
        );
    }

    return (
        <div>
            <h2>Contratos de crédito</h2>
            {formulario}
            <Mensagem tipo="erro" texto={erro} />
            <Tabela colunas={['Cliente', 'Automóvel', 'Banco', 'Valor', 'Prazo', 'Situação', 'Ações']} linhas={linhas} />
        </div>
    );
}

export default Contratos;
