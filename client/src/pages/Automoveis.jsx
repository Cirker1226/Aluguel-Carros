import { useState, useEffect } from 'react';
import api from '../api.js';
import CartaoCarro from '../components/CartaoCarro.jsx';
import Mensagem from '../components/Mensagem.jsx';
import FormAutomovel from '../components/FormAutomovel.jsx';
import estilos from '../styles/automoveis.module.css';

function Automoveis(props) {
    const ehAgente = props.usuario.perfil === 'agente';

    const [automoveis, setAutomoveis] = useState([]);
    const [clientes, setClientes] = useState([]);
    const [agentes, setAgentes] = useState([]);
    const [idEditando, setIdEditando] = useState('');
    const [marca, setMarca] = useState('');
    const [modelo, setModelo] = useState('');
    const [ano, setAno] = useState('');
    const [placa, setPlaca] = useState('');
    const [matricula, setMatricula] = useState('');
    const [tipoDono, setTipoDono] = useState('Empresa');
    const [dono, setDono] = useState('');
    const [foto, setFoto] = useState('');
    const [mostrarForm, setMostrarForm] = useState(false);
    const [erro, setErro] = useState('');

    async function carregar() {
        try {
            setAutomoveis(await api('/automoveis', 'GET'));
            if (ehAgente) {
                setClientes(await api('/clientes', 'GET'));
                setAgentes(await api('/agentes', 'GET'));
            }
        } catch (e) {
            setErro(e.message);
        }
    }

    useEffect(function () {
        carregar();
    }, []);

    function limpar() {
        setIdEditando('');
        setMarca('');
        setModelo('');
        setAno('');
        setPlaca('');
        setMatricula('');
        setTipoDono('Empresa');
        setDono('');
        setFoto('');
        setErro('');
        setMostrarForm(false);
    }

    function preencher(carro) {
        setIdEditando(carro._id);
        setMarca(carro.marca);
        setModelo(carro.modelo);
        setAno(carro.ano);
        setPlaca(carro.placa);
        setMatricula(carro.matricula);
        if (carro.proprietarioModelo === 'Cliente') {
            setTipoDono('Cliente');
        } else {
            setTipoDono(carro.proprietario.tipo);
        }
        setDono(carro.proprietario._id);
        if (carro.foto) {
            setFoto(carro.foto);
        } else {
            setFoto('');
        }
        setMostrarForm(true);
        window.scrollTo(0, 0);
    }

    async function salvar(evento) {
        evento.preventDefault();
        let proprietarioModelo = 'Agente';
        if (tipoDono === 'Cliente') {
            proprietarioModelo = 'Cliente';
        }
        const dados = { marca, modelo, ano, placa, matricula, foto, proprietarioModelo, proprietario: dono };

        try {
            if (idEditando) {
                await api('/automoveis/' + idEditando, 'PUT', dados);
            } else {
                await api('/automoveis', 'POST', dados);
            }
            limpar();
            carregar();
        } catch (e) {
            setErro(e.message);
        }
    }

    async function excluir(id) {
        if (!window.confirm('Excluir este automóvel?')) {
            return;
        }
        try {
            await api('/automoveis/' + id, 'DELETE');
            carregar();
        } catch (e) {
            setErro(e.message);
        }
    }

    const cartoes = [];
    for (let i = 0; i < automoveis.length; i++) {
        cartoes.push(
            <CartaoCarro
                key={automoveis[i]._id}
                carro={automoveis[i]}
                ehAgente={ehAgente}
                aoEditar={preencher}
                aoExcluir={excluir}
            />
        );
    }

    // O formulario so aparece quando o agente pede
    let formulario = null;
    let botaoNovo = null;
    if (ehAgente && mostrarForm) {
        formulario = (
            <FormAutomovel
                marca={marca} setMarca={setMarca}
                modelo={modelo} setModelo={setModelo}
                ano={ano} setAno={setAno}
                placa={placa} setPlaca={setPlaca}
                matricula={matricula} setMatricula={setMatricula}
                foto={foto} setFoto={setFoto}
                tipoDono={tipoDono} setTipoDono={setTipoDono}
                dono={dono} setDono={setDono}
                clientes={clientes} agentes={agentes}
                aoSalvar={salvar} aoLimpar={limpar}
            />
        );
    }
    if (ehAgente && !mostrarForm) {
        botaoNovo = <button onClick={function () { setMostrarForm(true); }}>Novo automóvel</button>;
    }

    let lista = <div className={estilos.gradeCarros}>{cartoes}</div>;
    if (cartoes.length === 0) {
        lista = <p className={estilos.semCarros}>Nenhum automóvel cadastrado ainda.</p>;
    }

    return (
        <div>
            <div className={estilos.topoAutomoveis}>
                <h2>Automóveis</h2>
                {botaoNovo}
            </div>
            {formulario}
            <Mensagem tipo="erro" texto={erro} />
            {lista}
        </div>
    );
}

export default Automoveis;
