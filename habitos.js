// backend/routes/habitos.js

const express = require('express');
const router = express.Router();
const Habito = require('../models/Habito');
const authMiddleware = require('../middleware/auth'); // 🟢 NOVO: Importa o middleware JWT

// Aplica o middleware de autenticação a todas as rotas de hábitos.
// Isso garante que apenas usuários logados (com um Token válido) podem acessar.
router.use(authMiddleware); 

// 1. Rota para CRIAR um novo hábito (POST)
router.post('/criar', async (req, res) => {
    try {
        // 🟢 AGORA PEGA O ID DO USUÁRIO DO TOKEN VERIFICADO PELO MIDDLEWARE
        const usuarioId = req.usuarioId; 

        const novoHabito = await Habito.create({
            nome: req.body.nome,
            descricao: req.body.descricao,
            frequencia: req.body.frequencia,
            usuarioId: usuarioId // ⬅️ Vínculo dinâmico com o usuário logado
        });

        res.status(201).json({ 
            mensagem: 'Hábito criado com sucesso!', 
            habito: novoHabito 
        });

    } catch (error) {
        console.error('Erro ao criar hábito:', error);
        res.status(500).json({ 
            mensagem: 'Erro interno do servidor ao criar hábito.' 
        });
    }
});

// 2. Rota para LER (Listar) todos os hábitos do usuário (GET)
router.get('/', async (req, res) => {
    try {
        // 🟢 PEGA O ID DO USUÁRIO DO TOKEN
        const usuarioId = req.usuarioId; 

        const habitos = await Habito.findAll({
            where: {
                usuarioId: usuarioId // ⬅️ Lista apenas os hábitos do usuário logado
            }
        });

        res.status(200).json(habitos);

    } catch (error) {
        console.error('Erro ao buscar hábitos:', error);
        res.status(500).json({ 
            mensagem: 'Erro interno do servidor ao buscar hábitos.' 
        });
    }
});

// 3. Rota para ATUALIZAR um hábito (PUT)
router.put('/:id', async (req, res) => {
    try {
        const habitoId = req.params.id;
        // 🟢 PEGA O ID DO USUÁRIO DO TOKEN
        const usuarioId = req.usuarioId; 

        // Garante que só o dono do hábito pode atualizá-lo
        const [updatedRows] = await Habito.update(req.body, {
            where: {
                id: habitoId,
                usuarioId: usuarioId
            }
        });

        if (updatedRows === 0) {
            return res.status(404).json({ mensagem: 'Hábito não encontrado ou você não tem permissão.' });
        }

        res.status(200).json({ mensagem: 'Hábito atualizado com sucesso!' });
    } catch (error) {
        console.error('Erro ao atualizar hábito:', error);
        res.status(500).json({ mensagem: 'Erro interno do servidor ao atualizar hábito.' });
    }
});


// 4. Rota para DELETAR um hábito (DELETE)
router.delete('/:id', async (req, res) => {
    try {
        const habitoId = req.params.id;
        // 🟢 PEGA O ID DO USUÁRIO DO TOKEN
        const usuarioId = req.usuarioId;

        // Garante que só o dono do hábito pode deletá-lo
        const deletedRows = await Habito.destroy({
            where: {
                id: habitoId,
                usuarioId: usuarioId
            }
        });

        if (deletedRows === 0) {
            return res.status(404).json({ mensagem: 'Hábito não encontrado ou você não tem permissão.' });
        }

        res.status(200).json({ mensagem: 'Hábito excluído com sucesso.' });
    } catch (error) {
        console.error('Erro ao deletar hábito:', error);
        res.status(500).json({ mensagem: 'Erro interno do servidor ao deletar hábito.' });
    }
});

module.exports = router;