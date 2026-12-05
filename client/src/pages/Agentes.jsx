import { useState, useEffect } from 'react';
import api from '../api.js';
import Tabela from '../components/Tabela.jsx';
import Mensagem from '../components/Mensagem.jsx';
import estilos from '../styles/agentes.module.css';

function Agentes() {
    const [agentes, setAgentes] = useState([]);
    const [erro, setErro] = useState('');

    useEffect(function () {
        async function carregar() {
            try {
                setAgentes(await api('/agentes', 'GET'));
            } catch (e) {
                setErro(e.message);
            }
        }
        carregar();
    }, []);

    const linhas = [];
    for (let i = 0; i < agentes.length; i++) {
        linhas.push(
            <tr key={agentes[i]._id}>
                <td>{agentes[i].nome}</td>
                <td className={estilos.tipoAgente}>{agentes[i].tipo}</td>
                <td>{agentes[i].cnpj}</td>
                <td>{agentes[i].endereco}</td>
            </tr>
        );
    }

    return (
        <div>
            <h2>Agentes</h2>
            <Mensagem tipo="erro" texto={erro} />
            <Tabela colunas={['Nome', 'Tipo', 'CNPJ', 'Endereço']} linhas={linhas} />
        </div>
    );
}

export default Agentes;
