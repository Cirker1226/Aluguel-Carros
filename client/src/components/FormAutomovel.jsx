import Campo from './Campo.jsx';
import formulario from '../styles/formulario.module.css';
import botao from '../styles/botao.module.css';

function FormAutomovel(props) {
    // Lista de donos possiveis, de acordo com o tipo escolhido
    const opcoesDono = [];
    if (props.tipoDono === 'Cliente') {
        for (let i = 0; i < props.clientes.length; i++) {
            opcoesDono.push(<option key={props.clientes[i]._id} value={props.clientes[i]._id}>{props.clientes[i].nome}</option>);
        }
    } else {
        for (let i = 0; i < props.agentes.length; i++) {
            if (props.agentes[i].tipo === props.tipoDono) {
                opcoesDono.push(<option key={props.agentes[i]._id} value={props.agentes[i]._id}>{props.agentes[i].nome}</option>);
            }
        }
    }

    return (
        <form className={formulario.formulario} onSubmit={props.aoSalvar}>
            <Campo texto="Marca" valor={props.marca} aoMudar={props.setMarca} />
            <Campo texto="Modelo" valor={props.modelo} aoMudar={props.setModelo} />
            <Campo texto="Ano" tipo="number" min="1900" valor={props.ano} aoMudar={props.setAno} />
            <Campo texto="Placa" valor={props.placa} aoMudar={props.setPlaca} />
            <Campo texto="Matrícula" valor={props.matricula} aoMudar={props.setMatricula} />
            <Campo texto="Foto (link da imagem, opcional)" placeholder="https://..." opcional={true} valor={props.foto} aoMudar={props.setFoto} />
            <label>Tipo do proprietário
                <select value={props.tipoDono} onChange={function (e) { props.setTipoDono(e.target.value); props.setDono(''); }}>
                    <option value="Cliente">Cliente</option>
                    <option value="Empresa">Empresa</option>
                    <option value="Banco">Banco</option>
                </select>
            </label>
            <label>Proprietário
                <select value={props.dono} onChange={function (e) { props.setDono(e.target.value); }} required>
                    <option value="">Selecione</option>
                    {opcoesDono}
                </select>
            </label>
            <div className={formulario.acoesForm}>
                <button type="submit">Salvar</button>
                <button type="button" className={botao.secundario} onClick={props.aoLimpar}>Fechar</button>
            </div>
        </form>
    );
}

export default FormAutomovel;
