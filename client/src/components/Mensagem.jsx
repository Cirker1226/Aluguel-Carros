import estilos from '../styles/mensagem.module.css';
import formulario from '../styles/formulario.module.css';

// Nao mostra nada quando nao ha texto
function Mensagem(props) {
    if (!props.texto) {
        return null;
    }

    let classe = estilos.mensagem + ' ' + formulario.linhaToda;
    if (props.tipo === 'erro') {
        classe = estilos.mensagem + ' ' + estilos.erro + ' ' + formulario.linhaToda;
    }
    return <p className={classe} role="status">{props.texto}</p>;
}

export default Mensagem;
