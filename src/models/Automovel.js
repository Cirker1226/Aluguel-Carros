const mongoose = require('mongoose');

const automovelSchema = new mongoose.Schema({
    marca: {type: String, required: true},
    modelo: {type: String, required: true},
    ano: {type: Number, required: true, min: 1900},
    placa: {type: String, required: true, unique: true, uppercase: true, trim: true},
    matricula: {type: String, required: true, unique: true},
    foto: {type: String, trim: true}, // Link da imagem (opcional)
    // O proprietario pode ser um Cliente ou um Agente (que e Empresa ou Banco)
    proprietarioModelo: {type: String, required: true, enum: ['Cliente', 'Agente']},
    proprietario: {type: mongoose.Schema.Types.ObjectId, required: true, refPath: 'proprietarioModelo'},
}, {timestamps: true});

module.exports = mongoose.model('Automovel', automovelSchema);
