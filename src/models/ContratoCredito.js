const mongoose = require('mongoose');

const contratoSchema = new mongoose.Schema({
    pedido: {type: mongoose.Schema.Types.ObjectId, ref: 'Pedido', required: true, unique: true},
    banco: {type: mongoose.Schema.Types.ObjectId, ref: 'Agente', required: true},
    valorFinanciado: {type: Number, required: true, min: 1},
    prazoMeses: {type: Number, required: true, min: 1},
    situacao: {
        type: String,
        enum: ['Em análise', 'Concedido', 'Quitado', 'Cancelado'],
        default: 'Em análise',
    },
}, {timestamps: true});

module.exports = mongoose.model('ContratoCredito', contratoSchema);
