import Status from './Status.jsx';
import ListaRendimentos from './ListaRendimentos.jsx';
import estilos from '../styles/pedidos.module.css';
import botao from '../styles/botao.module.css';

// Mostra a data sem mudar o dia por causa do fuso horario
function formatarData(data) {
    return new Date(data).toLocaleDateString('pt-BR', { timeZone: 'UTC' });
}

// Uma linha da tabela de pedidos
function LinhaPedido(props) {
    const pedido = props.pedido;
    const usuario = props.usuario;
    const ehCliente = usuario.perfil === 'cliente';

    let analise = 'Aguardando';
    if (pedido.avaliacao) {
        analise = (
            <>
                <div>{pedido.avaliacao.parecer} por {pedido.avaliacao.agente.nome}</div>
                <div>em {new Date(pedido.avaliacao.data).toLocaleDateString('pt-BR')}</div>
                <div>{pedido.avaliacao.observacao}</div>
            </>
        );
    }

    // Os botoes dependem do perfil e do status
    const botoes = [];
    if (ehCliente && pedido.status === 'Em análise') {
        botoes.push(<button key="editar" className={botao.secundario + ' ' + botao.pequeno} onClick={function () { props.aoEditar(pedido); }}>Editar</button>);
    }
    if (ehCliente && (pedido.status === 'Em análise' || pedido.status === 'Aprovado')) {
        botoes.push(<button key="cancelar" className={botao.secundario + ' ' + botao.pequeno} onClick={function () { props.aoCancelar(pedido._id); }}>Cancelar</button>);
    }
    if (!ehCliente && pedido.status === 'Em análise') {
        botoes.push(<button key="avaliar" className={botao.pequeno} onClick={function () { props.aoAvaliar(pedido._id); }}>Avaliar</button>);
    }
    if (!ehCliente && pedido.status === 'Aprovado' && pedido.avaliacao.agente._id === usuario.id) {
        botoes.push(<button key="executar" className={botao.pequeno} onClick={function () { props.aoExecutar(pedido._id); }}>Confirmar contrato</button>);
    }

    return (
        <tr>
            <td>
                <strong>{pedido.cliente.nome}</strong>
                <div>{pedido.cliente.profissao}</div>
                <ListaRendimentos vinculos={pedido.cliente.vinculos} />
            </td>
            <td>{pedido.automovel.marca} {pedido.automovel.modelo} - {pedido.automovel.placa}</td>
            <td>{formatarData(pedido.dataInicio)} a {formatarData(pedido.dataFim)}</td>
            <td>{new Date(pedido.createdAt).toLocaleDateString('pt-BR')}</td>
            <td><Status texto={pedido.status} /></td>
            <td className={estilos.celulaAnalise}>{analise}</td>
            <td>{botoes}</td>
        </tr>
    );
}

export default LinhaPedido;
