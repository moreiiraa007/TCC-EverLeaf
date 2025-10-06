// backend/server.js

const express = require('express');
const cors = require('cors');
const sequelize = require('./config/database');

// Importação dos modelos (Para que o Sequelize saiba quais tabelas criar/sincronizar)
const Usuario = require('./models/Usuario');
const Habito = require('./models/Habito'); 
const Registro = require('./models/Registro'); // 🟢 NOVO: Importação do modelo Registro

// Importação das rotas
const cadastroRoutes = require('./routes/cadastro');
const loginRoutes = require('./routes/login');
const habitosRoutes = require('./routes/habitos'); 
const registrosRoutes = require('./routes/registros'); // 🟢 NOVO: Importação da rota

const app = express();
const PORT = 3000;

// Middleware
app.use(cors()); 
app.use(express.json()); 

// Rotas
app.use('/api/cadastro', cadastroRoutes);
app.use('/api/login', loginRoutes);
app.use('/api/habitos', habitosRoutes);
app.use('/api/registros', registrosRoutes); // 🟢 CONEXÃO DA NOVA ROTA

// Conexão com o banco de dados e inicialização do servidor
sequelize.authenticate()
    .then(() => {
        console.log('Conexão com o banco de dados estabelecida com sucesso.');
        
        // Sincroniza os modelos. As tabelas 'Habitos' e 'Registros' serão criadas.
        return sequelize.sync({}); 
    })
    .then(() => {
        app.listen(PORT, () => {
            console.log(`Servidor rodando na porta ${PORT}`);
        });
    })
    .catch(err => {
        console.error('Erro ao conectar ou sincronizar o banco de dados:', err);
    });