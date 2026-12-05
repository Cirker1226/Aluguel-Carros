import Campo from './Campo.jsx';
import formulario from '../styles/formulario.module.css';
import botao from '../styles/botao.module.css';

// Formulario do cliente para criar ou editar um pedido
function FormPedido(props) {
    const opcoes = [];
    for (let i = 0; i < props.automoveis.length; i++) {
        const carro = props.automoveis[i];
        opcoes.push(<option key={carro._id} value={carro._id}>{carro.marca} {carro.modelo} - {carro.placa}</option>);
    }

    let titulo = 'Novo pedido';
    if (props.editando) {
        titulo = 'Editando pedido';
    }

    return (
        <form className={formulario.formulario} onSubmit={props.aoSalvar}>
            <h3>{titulo}</h3>
            <label>Automóvel
                <select value={props.automovel} onChange={function (e) { props.setAutomovel(e.target.value); }} required>
                    <option value="">Selecione</option>
                    {opcoes}
                </select>
            </label>
            <Campo texto="Data inicial" tipo="date" valor={props.dataInicio} aoMudar={props.setDataInicio} />
            <Campo texto="Data final" tipo="date" valor={props.dataFim} aoMudar={props.setDataFim} />
            <div className={formulario.acoesForm}>
                <button type="submit">Salvar pedido</button>
                <button type="button" className={botao.secundario} onClick={props.aoLimpar}>Limpar</button>
            </div>
        </form>
    );
}

export default FormPedido;
