import 'bootstrap-icons/font/bootstrap-icons.css';
import estilos from '../styles/menu.module.css';

// props.itens e uma lista de { pagina, texto, icone }
function Menu(props) {
    const botoes = [];
    for (let i = 0; i < props.itens.length; i++) {
        const item = props.itens[i];
        let classe = '';
        if (item.pagina === props.atual) {
            classe = estilos.ativo;
        }
        botoes.push(
            <button key={item.pagina} className={classe} title={item.texto} aria-label={item.texto} onClick={function () { props.aoEscolher(item.pagina); }}>
                <i className={'bi ' + item.icone} aria-hidden="true"></i>
                <span>{item.texto}</span>
            </button>
        );
    }

    return <nav className={estilos.menu}>{botoes}</nav>;
}

export default Menu;
