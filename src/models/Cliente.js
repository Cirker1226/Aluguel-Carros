const mongoose = require('mongoose');

const vinculoSchema = new mongoose.Schema({
    empregador: {type: String, required: true},
    rendimento: {type: Number, required: true, min: 0},
});

// Regra de negocio: no maximo 3 vinculos
function maximoTresVinculos(vinculos) {
    return vinculos.length <= 3;
}

const clienteSchema = new mongoose.Schema({
    nome: {type: String, required: true},
    cpf: {type: String, required: true, unique: true},
    rg: {type: String, required: true},
    endereco: {type: String, required: true},
    profissao: {type: String, required: true},
    vinculos: {
        type: [vinculoSchema],
        validate: {validator: maximoTresVinculos, message: 'Cada cliente pode ter no maximo 3 vinculos'},
    },
    email: {type: String, required: true, unique: true, lowercase: true, trim: true},
    senha: {type: String, required: true},
}, {timestamps: true}); // Gera a data e o horario que o cliente foi criado

// A senha nunca vai nas respostas da API
clienteSchema.set('toJSON', {
    transform: function (documento, retorno) {
        delete retorno.senha;
        return retorno;
    }
});

module.exports = mongoose.model('Cliente', clienteSchema);
