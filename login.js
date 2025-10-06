// backend/routes/login.js

const express = require('express');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken'); // 🟢 NOVO: Importa a biblioteca JWT
const { secret, expiresIn } = require('../config/jwt'); // 🟢 NOVO: Importa a chave secreta e tempo de expiração
const router = express.Router();
const Usuario = require('../models/Usuario');

router.post('/', async (req, res) => {
    const { email, senha } = req.body;

    try {
        const usuario = await Usuario.findOne({ where: { email } });

        if (!usuario) {
            return res.status(401).json({ mensagem: 'Credenciais inválidas. Usuário não encontrado.' });
        }

        const senhaValida = await bcrypt.compare(senha, usuario.senha);

        if (!senhaValida) {
            return res.status(401).json({ mensagem: 'Credenciais inválidas. Senha incorreta.' });
        }

        // 🟢 NOVO: GERAÇÃO DO TOKEN JWT
        // 1. Payload: Guardamos apenas o ID e email, que são necessários
        const token = jwt.sign(
            { id: usuario.id, email: usuario.email }, 
            secret, 
            { expiresIn }
        );

        // 2. Retorna o token para o frontend
        return res.status(200).json({ 
            mensagem: 'Login bem-sucedido!', 
            token: token, // ⬅️ O frontend deve armazenar este token!
            usuario: {
                id: usuario.id,
                email: usuario.email,
                nome: usuario.nome
            }
        });

    } catch (error) {
        console.error('Erro no login:', error);
        return res.status(500).json({ mensagem: 'Erro interno do servidor.' });
    }
});

module.exports = router;