import { useState } from 'react';
import api from '../api.js';
import Campo from '../components/Campo.jsx';
import Mensagem from '../components/Mensagem.jsx';
import formulario from '../styles/formulario.module.css';
import estilos from '../styles/login.module.css';

function Login(props) {
    const [email, setEmail] = useState('');
    const [senha, setSenha] = useState('');
    const [erro, setErro] = useState('');

    async function enviar(evento) {
        evento.preventDefault(); // Nao recarrega a pagina
        try {
            const usuario = await api('/login', 'POST', { email: email, senha: senha });
            props.aoEntrar(usuario);
        } catch (e) {
            setErro(e.message);
        }
    }

    return (
        <div className={estilos.login}>
            <img className={estilos.loginLogo} src="/logo.png" alt="Ricoy Automóveis - Aluguel de carros" />
            <form className={formulario.formulario} onSubmit={enviar}>
                <h2>Entrar</h2>
                <Campo texto="E-mail" tipo="email" valor={email} aoMudar={setEmail} />
                <Campo texto="Senha" tipo="password" valor={senha} aoMudar={setSenha} />
                <div className={formulario.acoesForm}>
                    <button type="submit">Entrar</button>
                </div>
                <Mensagem tipo="erro" texto={erro} />
            </form>
        </div>
    );
}

export default Login;
