import estilos from '../styles/tabela.module.css';

// props.colunas: nomes das colunas. props.linhas: lista de <tr>
function Tabela(props) {
    const titulos = [];
    for (let i = 0; i < props.colunas.length; i++) {
        titulos.push(<th key={i}>{props.colunas[i]}</th>);
    }

    let corpo = props.linhas;
    if (props.linhas.length === 0) {
        corpo = <tr><td className={estilos.vazio} colSpan={props.colunas.length}>Nada para mostrar aqui ainda.</td></tr>;
    }

    return (
        <div className={estilos.tabela}>
            <table>
                <thead><tr>{titulos}</tr></thead>
                <tbody>{corpo}</tbody>
            </table>
        </div>
    );
}

export default Tabela;
