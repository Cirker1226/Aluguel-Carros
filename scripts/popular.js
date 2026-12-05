// Cria dados de exemplo no banco: npm run popular
// Pode rodar mais de uma vez: so cria o que ainda nao existe e nao apaga nada
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const conectarBanco = require('../src/config/database');
const Cliente = require('../src/models/Cliente');
const Agente = require('../src/models/Agente');
const Automovel = require('../src/models/Automovel');

const carros = [
    { marca: 'Fiat', modelo: 'Argo', ano: 2020, placa: 'ABC1D23', matricula: 'V001', foto: '/carros/argo.jpg' },
    { marca: 'Volkswagen', modelo: 'Polo', ano: 2018, placa: 'DEF4G56', matricula: 'V002', foto: '/carros/polo.jpg' },
    { marca: 'Chevrolet', modelo: 'Onix', ano: 2020, placa: 'GHI7J89', matricula: 'V003', foto: '/carros/onix.jpg' },
    { marca: 'Hyundai', modelo: 'HB20S', ano: 2021, placa: 'JKL2M34', matricula: 'V004', foto: '/carros/hb20.jpg' },
    { marca: 'Toyota', modelo: 'Corolla', ano: 2020, placa: 'MNO5P67', matricula: 'V005', foto: '/carros/corolla.jpg' },
    { marca: 'Jeep', modelo: 'Compass', ano: 2018, placa: 'PQR8S90', matricula: 'V006', foto: '/carros/compass.jpg' },
    { marca: 'Honda', modelo: 'Civic', ano: 2022, placa: 'STU1V23', matricula: 'V007', foto: '/carros/civic.jpg' },
    { marca: 'Renault', modelo: 'Kwid', ano: 2023, placa: 'VWX4Y56', matricula: 'V008', foto: '/carros/kwid.jpg' },
    { marca: 'Ford', modelo: 'Mustang GT', ano: 2018, placa: 'YZA7B89', matricula: 'V009', foto: '/carros/mustang.jpg' },
];

async function popular() {
    await conectarBanco();
    const senha = await bcrypt.hash('123456', 10);

    if (!(await Cliente.exists({ email: 'ricoy@gmail.com' }))) {
        await Cliente.create({
            nome: 'Matheus Ricoy', cpf: '123.456.789-20', rg: 'MG-34.530.637',
            endereco: 'Rua Exemplo, 100', profissao: 'Analista',
            vinculos: [{ empregador: 'Empresa X', rendimento: 3500 }],
            email: 'ricoy@gmail.com', senha: senha,
        });
    }

    let empresa = await Agente.findOne({ email: 'ricoyautomoveis@gmail.com' });
    if (!empresa) {
        empresa = await Agente.create({
            nome: 'Ricoy Automoveis', cnpj: '84.453.530/0001-00', endereco: 'Av. Exemplo, 200',
            tipo: 'Empresa', email: 'ricoyautomoveis@gmail.com', senha: senha,
        });
    }

    if (!(await Agente.exists({ email: 'ricoyinterprise@gmail.com' }))) {
        await Agente.create({
            nome: 'Ricoy Interprise Exemplo', cnpj: '67.324.530/2202-00', endereco: 'Av. Exemplo, 300',
            tipo: 'Ricoy Interprise', email: 'ricoyinterprise@gmail.com', senha: senha,
        });
    }

    for (let i = 0; i < carros.length; i++) {
        const existente = await Automovel.findOne({ placa: carros[i].placa });
        if (!existente) {
            carros[i].proprietarioModelo = 'Agente';
            carros[i].proprietario = empresa._id;
            await Automovel.create(carros[i]);
        } else if (!existente.foto) {
            // Carro de exemplo antigo, ainda sem foto
            existente.foto = carros[i].foto;
            existente.ano = carros[i].ano;
            await existente.save();
        }
    }

    console.log('Dados de exemplo prontos. Senha de todos: 123456');
    await mongoose.disconnect();
}

popular();
