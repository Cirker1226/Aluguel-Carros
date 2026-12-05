import { useState, useEffect } from 'react';
import api from '../api.js';
import Tabela from '../components/Tabela.jsx';
import Mensagem from '../components/Mensagem.jsx';
import ListaRendimentos from '../components/ListaRendimentos.jsx';
import estilos from '../styles/clientes.module.css';

// Consulta de clientes (somente agentes)
function Clientes() {
    const [clientes, setClientes] = useState([]);
    const [erro, setErro] = useState('');

    useEffect(function () {
        async function carregar() {
            try {
                setClientes(await api('/clientes', 'GET'));
            } catch (e) {
                setErro(e.message);
            }
        }
        carregar();
    }, []);

    const linhas = [];
    for (let i = 0; i < clientes.length; i++) {
        const cliente = clientes[i];
        linhas.push(
            <tr key={cliente._id}>
                <td className={estilos.nomeCliente}>{cliente.nome}</td>
                <td>{cliente.cpf}</td>
                <td>{cliente.rg}</td>
                <td>{cliente.endereco}</td>
                <td>{cliente.profissao}</td>
                <td><ListaRendimentos vinculos={cliente.vinculos} /></td>
            </tr>
        );
    }

    return (
        <div>
            <h2>Clientes</h2>
            <Mensagem tipo="erro" texto={erro} />
            <Tabela colunas={['Nome', 'CPF', 'RG', 'Endereço', 'Profissão', 'Rendimentos']} linhas={linhas} />
        </div>
    );
}

export default Clientes;
