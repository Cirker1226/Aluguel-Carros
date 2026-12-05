import estilos from '../styles/campo.module.css';

// Um label com seu input. props.aoMudar recebe o texto digitado
function Campo(props) {
    return (
        <label className={estilos.campo}>{props.texto}
            <input
                type={props.tipo}
                value={props.valor}
                min={props.min}
                step={props.step}
                minLength={props.minLength}
                onChange={function (e) { props.aoMudar(e.target.value); }}
                placeholder={props.placeholder}
                required={!props.opcional}
            />
        </label>
    );
}

export default Campo;
