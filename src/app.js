// IMPORTS Gerais

const path = require('path');
const express = require('express');
const session = require('express-session');
const conectarBanco = require('./config/database');
const clienteRouter = require('./routes/clienteRoutes');
const agenteRouter = require('./routes/agenteRoutes');
const authRouter = require('./routes/authRoutes');
const automovelRouter = require('./routes/automovelRoutes');
const pedidoRouter = require('./routes/pedidoRoutes');
const contratoRouter = require('./routes/contratoRoutes');
const tratarErros = require('./middlewares/erros');

/* ---------------------------------------------------------------- */

const app = express(); // Cria e inicializa a aplicação
const PORT = process.env.PORT || 3000; // Roda na PORTA que está no .env

app.use(express.urlencoded({ extended: true })); // Permite a coleta de dados enviados por formularios
app.use(express.json()); // Permite a leitura de dados JSON

// Evita erro quando a requisicao chega sem corpo
app.use(function (req, res, next) {
    if (!req.body) {
        req.body = {};
    }
    next();
});

// Guarda quem esta logado
app.use(session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: { httpOnly: true, sameSite: 'lax' },
}));

/* ---------------------------------------------------------------- */

app.use('/api', authRouter);
app.use('/api/clientes', clienteRouter);
app.use('/api/agentes', agenteRouter);
app.use('/api/automoveis', automovelRouter);
app.use('/api/pedidos', pedidoRouter);
app.use('/api/contratos', contratoRouter);

// Entrega o React ja compilado (npm run build)
app.use(express.static(path.join(__dirname, '..', 'client', 'dist')));

app.use(tratarErros); // Precisa ser o ultimo

// Espera a conexão com o banco de dados para inicializar
async function iniciar() {
    await conectarBanco();
    app.listen (PORT, () => {
        console.log(`Servidor rodando na porta ${PORT}!`);
    });
}

iniciar();
