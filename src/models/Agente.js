const mongoose = require('mongoose');

const agenteSchema = new mongoose.Schema({
    nome: {type: String, required: true},
    cnpj: {type: String, required: true, unique: true},
    endereco: {type: String, required: true},
    tipo: {type: String, required: true, enum: ['Empresa', 'Banco']},
    email: {type: String, required: true, unique: true, lowercase: true, trim: true},
    senha: {type: String, required: true},
}, {timestamps: true});

agenteSchema.set('toJSON', {
    transform: function (documento, retorno) {
        delete retorno.senha;
        return retorno;
    }
});

module.exports = mongoose.model('Agente', agenteSchema);
