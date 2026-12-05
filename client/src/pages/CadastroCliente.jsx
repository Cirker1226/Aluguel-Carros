import { useState, useEffect } from 'react';
import api from '../api.js';
import Campo from '../components/Campo.jsx';
import CamposVinculos from '../components/CamposVinculos.jsx';
import Mensagem from '../components/Mensagem.jsx';
import formulario from '../styles/formulario.module.css';
import estilos from '../styles/cadastro.module.css';
import botao from '../styles/botao.module.css';

// Serve para cadastrar (sem props.id) e para editar (com props.id)
function CadastroCliente(props) {
    const [nome, setNome] = useState('');
    const [cpf, setCpf] = useState('');
    const [rg, setRg] = useState('');
    const [endereco, setEndereco] = useState('');
    const [profissao, setProfissao] = useState('');
    const [email, setEmail] = useState('');
    const [senha, setSenha] = useState('');
    const [vinculos, setVinculos] = useState([]);
    const [mensagem, setMensagem] = useState('');

    // Na edicao, busca os dados atuais
    useEffect(function () {
        async function carregar() {
            try {
                const cliente = await api('/clientes/' + props.id, 'GET');
                setNome(cliente.nome);
                setCpf(cliente.cpf);
                setRg(cliente.rg);
                setEndereco(cliente.endereco);
                setProfissao(cliente.profissao);
                setVinculos(cliente.vinculos);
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
        const dados = { nome, cpf, rg, endereco, profissao, vinculos };
        try {
            if (props.id) {
                await api('/clientes/' + props.id, 'PUT', dados);
                setMensagem('Cadastro atualizado');
            } else {
                dados.email = email;
                dados.senha = senha;
                await api('/clientes', 'POST', dados);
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
            await api('/clientes/' + props.id, 'DELETE');
            props.aoExcluir();
        } catch (e) {
            setMensagem(e.message);
        }
    }

    let titulo = 'Cadastro de cliente';
    let camposAcesso = (
        <>
            <Campo texto="E-mail" tipo="email" valor={email} aoMudar={setEmail} />
            <Campo texto="Senha (mínimo 6 caracteres)" tipo="password" minLength="6" valor={senha} aoMudar={setSenha} />
        </>
    );
    let botaoExcluir = null;
    if (props.id) {
        titulo = 'Meu cadastro';
        camposAcesso = null;
        botaoExcluir = <button type="button" className={botao.secundario} onClick={excluir}>Excluir meu cadastro</button>;
    }

    return (
        <form className={formulario.formulario + ' ' + estilos.cadastro} onSubmit={enviar}>
            <h2>{titulo}</h2>
            <Campo texto="Nome" valor={nome} aoMudar={setNome} />
            <Campo texto="CPF" valor={cpf} aoMudar={setCpf} />
            <Campo texto="RG" valor={rg} aoMudar={setRg} />
            <Campo texto="Endereço" valor={endereco} aoMudar={setEndereco} />
            <Campo texto="Profissão" valor={profissao} aoMudar={setProfissao} />
            {camposAcesso}
            <CamposVinculos vinculos={vinculos} aoMudar={setVinculos} />
            <div className={formulario.acoesForm}>
                <button type="submit">Salvar</button>
                {botaoExcluir}
            </div>
            <Mensagem texto={mensagem} />
        </form>
    );
}

export default CadastroCliente;
