import FotoCarro from './FotoCarro.jsx';
import estilos from '../styles/cartao-carro.module.css';
import botao from '../styles/botao.module.css';

function CartaoCarro(props) {
    const carro = props.carro;

    let nomeDono = '';
    if (carro.proprietario) {
        nomeDono = carro.proprietario.nome;
    }

    let acoes = null;
    if (props.ehAgente) {
        acoes = (
            <div className={estilos.acoes}>
                <button className={botao.secundario + ' ' + botao.pequeno} onClick={function () { props.aoEditar(carro); }}>Editar</button>
                <button className={botao.secundario + ' ' + botao.pequeno} onClick={function () { props.aoExcluir(carro._id); }}>Excluir</button>
            </div>
        );
    }

    return (
        <article className={estilos.cartao}>
            {/* O key faz a foto ser carregada de novo quando o link muda */}
            <FotoCarro key={carro.foto} foto={carro.foto} nome={carro.marca + ' ' + carro.modelo} />
            <div className={estilos.corpo}>
                <h3>{carro.marca} {carro.modelo}</h3>
                <dl>
                    <dt>Ano</dt><dd>{carro.ano}</dd>
                    <dt>Placa</dt><dd><span className={estilos.placa}>{carro.placa}</span></dd>
                    <dt>Matrícula</dt><dd>{carro.matricula}</dd>
                    <dt>Proprietário</dt><dd>{nomeDono}</dd>
                </dl>
                {acoes}
            </div>
        </article>
    );
}

export default CartaoCarro;
