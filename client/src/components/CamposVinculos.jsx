import Campo from './Campo.jsx';
import estilos from '../styles/vinculos.module.css';
import formulario from '../styles/formulario.module.css';
import botao from '../styles/botao.module.css';

// Os ate 3 vinculos do cliente. props.aoMudar recebe a nova lista
function CamposVinculos(props) {
    const vinculos = props.vinculos;

    // No React nao se altera a lista direto: criamos uma copia
    function copiar() {
        const copia = [];
        for (let i = 0; i < vinculos.length; i++) {
            copia.push({ empregador: vinculos[i].empregador, rendimento: vinculos[i].rendimento });
        }
        return copia;
    }

    function adicionar() {
        const copia = copiar();
        copia.push({ empregador: '', rendimento: '' });
        props.aoMudar(copia);
    }

    function alterar(posicao, campo, valor) {
        const copia = copiar();
        copia[posicao][campo] = valor;
        props.aoMudar(copia);
    }

    function remover(posicao) {
        const copia = copiar();
        copia.splice(posicao, 1);
        props.aoMudar(copia);
    }

    const campos = [];
    for (let i = 0; i < vinculos.length; i++) {
        campos.push(
            <fieldset className={estilos.vinculo} key={i}>
                <legend>Vínculo {i + 1}</legend>
                <Campo texto="Empregador" valor={vinculos[i].empregador} aoMudar={function (v) { alterar(i, 'empregador', v); }} />
                <Campo texto="Rendimento (R$)" tipo="number" min="0" step="0.01" valor={vinculos[i].rendimento} aoMudar={function (v) { alterar(i, 'rendimento', v); }} />
                <button type="button" className={botao.secundario + ' ' + botao.pequeno} onClick={function () { remover(i); }}>Remover</button>
            </fieldset>
        );
    }

    let botaoAdicionar = null;
    if (vinculos.length < 3) {
        botaoAdicionar = <button type="button" className={botao.secundario + ' ' + botao.pequeno} onClick={adicionar}>Adicionar vínculo</button>;
    }

    return (
        <div className={formulario.linhaToda}>
            {campos}
            {botaoAdicionar}
        </div>
    );
}

export default CamposVinculos;
