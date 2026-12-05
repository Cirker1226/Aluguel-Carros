import Campo from './Campo.jsx';
import formulario from '../styles/formulario.module.css';
import botao from '../styles/botao.module.css';

function FormContrato(props) {
    // So pedidos aprovados podem receber credito
    const opcoes = [];
    for (let i = 0; i < props.pedidos.length; i++) {
        const item = props.pedidos[i];
        if (item.status === 'Aprovado' || item.status === 'Contrato em execução') {
            opcoes.push(<option key={item._id} value={item._id}>{item.cliente.nome} - {item.automovel.modelo} ({item.status})</option>);
        }
    }

    return (
        <form className={formulario.formulario} onSubmit={props.aoSalvar}>
            <label>Pedido
                <select value={props.pedido} onChange={function (e) { props.setPedido(e.target.value); }} disabled={props.editando} required>
                    <option value="">Selecione</option>
                    {opcoes}
                </select>
            </label>
            <Campo texto="Valor financiado (R$)" tipo="number" min="1" step="0.01" valor={props.valorFinanciado} aoMudar={props.setValorFinanciado} />
            <Campo texto="Prazo (meses)" tipo="number" min="1" valor={props.prazoMeses} aoMudar={props.setPrazoMeses} />
            <label>Situação
                <select value={props.situacao} onChange={function (e) { props.setSituacao(e.target.value); }}>
                    <option value="Em análise">Em análise</option>
                    <option value="Concedido">Concedido</option>
                    <option value="Quitado">Quitado</option>
                    <option value="Cancelado">Cancelado</option>
                </select>
            </label>
            <div className={formulario.acoesForm}>
                <button type="submit">Salvar</button>
                <button type="button" className={botao.secundario} onClick={props.aoLimpar}>Limpar</button>
            </div>
        </form>
    );
}

export default FormContrato;
