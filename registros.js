// backend/routes/registros.js

const express = require('express');
const router = express.Router();
const Registro = require('../models/Registro');
const Habito = require('../models/Habito'); // Importa Habito para garantir que o usuário é o dono
const authMiddleware = require('../middleware/auth'); // 🟢 NOVO: Importa o middleware JWT

// Aplica o middleware de autenticação a todas as rotas de registro.
router.use(authMiddleware); 

// 1. Rota POST: Registrar a conclusão de um hábito (marcar como feito)
router.post('/concluir', async (req, res) => {
    try {
        const { habitoId, data } = req.body;
        const usuarioId = req.usuarioId; // Pega o ID do usuário logado

        if (!habitoId || !data) {
            return res.status(400).json({ mensagem: 'habitoId e data são obrigatórios.' });
        }
        
        // 🟢 NOVO: VERIFICA SE O HÁBITO PERTENCE AO USUÁRIO LOGADO
        const habito = await Habito.findOne({ where: { id: habitoId, usuarioId: usuarioId } });
        
        if (!habito) {
            return res.status(403).json({ mensagem: 'Acesso negado. Hábito não encontrado ou não pertence a você.' });
        }


        const novoRegistro = await Registro.create({
            habitoId,
            dataConclusao: data 
        });

        res.status(201).json({ 
            mensagem: 'Hábito registrado como concluído com sucesso!', 
            registro: novoRegistro 
        });

    } catch (error) {
        // Se a constraint UNIQUE falhar (tentar registrar duas vezes no mesmo dia)
        if (error.name === 'SequelizeUniqueConstraintError') {
             return res.status(400).json({ mensagem: 'Este hábito já foi concluído nesta data.' });
        }
        console.error('Erro ao registrar hábito:', error);
        res.status(500).json({ 
            mensagem: 'Erro interno do servidor ao registrar hábito.' 
        });
    }
});

// 2. Rota GET: Listar todos os registros de um hábito específico (para estatísticas)
router.get('/:habitoId', async (req, res) => {
    try {
        const habitoId = req.params.habitoId;
        const usuarioId = req.usuarioId; // Pega o ID do usuário logado
        
        // 🟢 NOVO: VERIFICA SE O HÁBITO PERTENCE AO USUÁRIO ANTES DE BUSCAR OS REGISTROS
        const habito = await Habito.findOne({ where: { id: habitoId, usuarioId: usuarioId } });
        
        if (!habito) {
            return res.status(403).json({ mensagem: 'Acesso negado. Hábito não encontrado ou não pertence a você.' });
        }


        const registros = await Registro.findAll({
            where: {
                habitoId: habitoId
            },
            order: [['dataConclusao', 'DESC']] 
        });

        res.status(200).json(registros);

    } catch (error) {
        console.error('Erro ao buscar registros:', error);
        res.status(500).json({ 
            mensagem: 'Erro interno do servidor ao buscar registros.' 
        });
    }
});

module.exports = router;