import { useState } from 'react';
import Menu from './Menu.jsx';
import estilos from '../styles/menu-lateral.module.css';

// Coluna da esquerda: marca em cima, menu no meio e usuario embaixo
function MenuLateral(props) {
    const [minimizado, setMinimizado] = useState(false);

    let classeMenu = estilos.menuLateral;
    let iconeBotao = 'bi bi-chevron-double-left';
    let textoBotao = 'Minimizar menu';
    if (minimizado) {
        classeMenu = estilos.menuLateral + ' ' + estilos.minimizado;
        iconeBotao = 'bi bi-chevron-double-right';
        textoBotao = 'Expandir menu';
    }

    function alternar() {
        if (minimizado) {
            setMinimizado(false);
        } else {
            setMinimizado(true);
        }
    }

    let areaUsuario = null;
    if (props.usuario) {
        let classe = estilos.usuario;
        if (props.atual === 'meuCadastro') {
            classe = estilos.usuario + ' ' + estilos.ativo;
        }
        areaUsuario = (
            <div className={estilos.areaUsuario}>
                {/* Clicar no nome abre o cadastro */}
                <button className={classe} title="Meu cadastro" aria-label={'Olá, ' + props.usuario.nome + '. Meu cadastro'} onClick={function () { props.aoEscolher('meuCadastro'); }}>
                    <i className="bi bi-person-circle" aria-hidden="true"></i>
                    <span className={estilos.texto}>
                        <strong>Olá, {props.usuario.nome}</strong>
                        <small>Meu cadastro</small>
                    </span>
                </button>
                <button className={estilos.sair} title="Sair" aria-label="Sair" onClick={props.aoSair}>
                    <i className="bi bi-box-arrow-right" aria-hidden="true"></i>
                    <span className={estilos.texto}>Sair</span>
                </button>
            </div>
        );
    }

    return (
        <aside className={classeMenu}>
            <div className={estilos.topoMenu}>
                <h1 className={estilos.marca}>
                    <img className={estilos.logoCompleta} src="/logo.png" alt="Ricoy Automóveis" />
                    <img className={estilos.logoSimbolo} src="/logo-simbolo.png" alt="Ricoy Automóveis" />
                </h1>
                <button className={estilos.minimizar} title={textoBotao} aria-label={textoBotao} onClick={alternar}>
                    <i className={iconeBotao} aria-hidden="true"></i>
                </button>
            </div>
            <Menu itens={props.itens} atual={props.atual} aoEscolher={props.aoEscolher} />
            {areaUsuario}
        </aside>
    );
}

export default MenuLateral;
