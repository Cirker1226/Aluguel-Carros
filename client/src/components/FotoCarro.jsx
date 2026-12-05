import { useState } from 'react';
import estilos from '../styles/cartao-carro.module.css';

// Mostra a foto do carro. Sem foto (ou com link quebrado), mostra um aviso
function FotoCarro(props) {
    const [quebrada, setQuebrada] = useState(false);

    if (!props.foto || quebrada) {
        return <div className={estilos.foto + ' ' + estilos.semFoto}>Sem foto</div>;
    }
    return <img className={estilos.foto} src={props.foto} alt={props.nome} onError={function () { setQuebrada(true); }} />;
}

export default FotoCarro;
