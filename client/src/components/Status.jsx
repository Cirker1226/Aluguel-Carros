import estilos from '../styles/status.module.css';

// Cada status tem uma cor
function Status(props) {
    let cor = '';
    if (props.texto === 'Em análise') {
        cor = estilos.analise;
    }
    if (props.texto === 'Aprovado' || props.texto === 'Concedido' || props.texto === 'Quitado') {
        cor = estilos.aprovado;
    }
    if (props.texto === 'Reprovado') {
        cor = estilos.reprovado;
    }
    if (props.texto === 'Cancelado') {
        cor = estilos.cancelado;
    }
    if (props.texto === 'Contrato em execução') {
        cor = estilos.execucao;
    }

    return <span className={estilos.status + ' ' + cor}>{props.texto}</span>;
}

export default Status;
