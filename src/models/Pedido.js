const mongoose = require('mongoose');

const avaliacaoSchema = new mongoose.Schema({
    agente: {type: mongoose.Schema.Types.ObjectId, ref: 'Agente', required: true},
    data: {type: Date, required: true},
    parecer: {type: String, required: true, enum: ['Aprovado', 'Reprovado']},
    observacao: {type: String, required: true},
});

const pedidoSchema = new mongoose.Schema({
    cliente: {type: mongoose.Schema.Types.ObjectId, ref: 'Cliente', required: true},
    automovel: {type: mongoose.Schema.Types.ObjectId, ref: 'Automovel', required: true},
    dataInicio: {type: Date, required: true},
    dataFim: {type: Date, required: true},
    status: {
        type: String,
        enum: ['Em análise', 'Aprovado', 'Reprovado', 'Cancelado', 'Contrato em execução'],
        default: 'Em análise',
    },
    avaliacao: avaliacaoSchema, // So existe depois que um agente analisa
}, {
    timestamps: true, // createdAt e a data de criacao do pedido
    optimisticConcurrency: true, // Impede que duas alteracoes ao mesmo tempo se sobrescrevam
});

module.exports = mongoose.model('Pedido', pedidoSchema);
