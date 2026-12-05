import { useState, useEffect } from 'react';
import api from '../api.js';
import Campo from '../components/Campo.jsx';
import Mensagem from '../components/Mensagem.jsx';
import formulario from '../styles/formulario.module.css';
import estilos from '../styles/cadastro.module.css';
import botao from '../styles/botao.module.css';

// Serve para cadastrar (sem props.id) e para editar (com props.id)
function CadastroAgente(props) {
    const [nome, setNome] = useState('');
    const [cnpj, setCnpj] = useState('');
    const [endereco, setEndereco] = useState('');
    const [tipo, setTipo] = useState('Empresa');
    const [email, setEmail] = useState('');
    const [senha, setSenha] = useState('');
    const [mensagem, setMensagem] = useState('');

    useEffect(function () {
        async function carregar() {
            try {
                const agente = await api('/agentes/' + props.id, 'GET');
                setNome(agente.nome);
                setCnpj(agente.cnpj);
                setEndereco(agente.endereco);
                setTipo(agente.tipo);
            } catch (e) {
                setMensagem(e.message);
            }
        }
        if (props.id) {
            carregar();
        }
    }, [props.id]);

    async function enviar(evento) {
        evento.preventDefault();
        try {
            if (props.id) {
                await api('/agentes/' + props.id, 'PUT', { nome, cnpj, endereco });
                setMensagem('Cadastro atualizado');
            } else {
                await api('/agentes', 'POST', { nome, cnpj, endereco, tipo, email, senha });
                alert('Cadastro feito! Agora é só entrar');
                props.aoTerminar();
            }
        } catch (e) {
            setMensagem(e.message);
        }
    }

    async function excluir() {
        if (!window.confirm('Excluir seu cadastro?')) {
            return;
        }
        try {
            await api('/agentes/' + props.id, 'DELETE');
            props.aoExcluir();
        } catch (e) {
            setMensagem(e.message);
        }
    }

    let titulo = 'Cadastro de agente';
    let camposNovo = (
        <>
            <label>Tipo
                <select value={tipo} onChange={function (e) { setTipo(e.target.value); }}>
                    <option value="Empresa">Empresa</option>
                    <option value="Banco">Banco</option>
                </select>
            </label>
            <Campo texto="E-mail" tipo="email" valor={email} aoMudar={setEmail} />
            <Campo texto="Senha (mínimo 6 caracteres)" tipo="password" minLength="6" valor={senha} aoMudar={setSenha} />
        </>
    );
    let botaoExcluir = null;
    if (props.id) {
        titulo = 'Meu cadastro (' + tipo + ')';
        camposNovo = null;
        botaoExcluir = <button type="button" className={botao.secundario} onClick={excluir}>Excluir meu cadastro</button>;
    }

    return (
        <form className={formulario.formulario + ' ' + estilos.cadastro} onSubmit={enviar}>
            <h2>{titulo}</h2>
            <Campo texto="Nome" valor={nome} aoMudar={setNome} />
            <Campo texto="CNPJ" valor={cnpj} aoMudar={setCnpj} />
            <Campo texto="Endereço" valor={endereco} aoMudar={setEndereco} />
            {camposNovo}
            <div className={formulario.acoesForm}>
                <button type="submit">Salvar</button>
                {botaoExcluir}
            </div>
            <Mensagem texto={mensagem} />
        </form>
    );
}

export default CadastroAgente;
