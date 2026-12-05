import estilos from '../styles/rendimentos.module.css';

function ListaRendimentos(props) {
    const itens = [];
    for (let i = 0; i < props.vinculos.length; i++) {
        itens.push(<div key={i}>{props.vinculos[i].empregador}: R$ {props.vinculos[i].rendimento}</div>);
    }
    return <div className={estilos.rendimentos}>{itens}</div>;
}

export default ListaRendimentos;
