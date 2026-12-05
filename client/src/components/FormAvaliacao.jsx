import formulario from '../styles/formulario.module.css';
import botao from '../styles/botao.module.css';

function FormAvaliacao(props) {
    return (
        <form className={formulario.formulario} onSubmit={props.aoSalvar}>
            <h3>Avaliação financeira</h3>
            <label>Parecer
                <select value={props.parecer} onChange={function (e) { props.setParecer(e.target.value); }}>
                    <option value="Aprovado">Aprovado</option>
                    <option value="Reprovado">Reprovado</option>
                </select>
            </label>
            <label className={formulario.linhaToda}>Justificativa
                <textarea value={props.observacao} onChange={function (e) { props.setObservacao(e.target.value); }} required />
            </label>
            <div className={formulario.acoesForm}>
                <button type="submit">Registrar avaliação</button>
                <button type="button" className={botao.secundario} onClick={props.aoFechar}>Fechar</button>
            </div>
        </form>
    );
}

export default FormAvaliacao;
