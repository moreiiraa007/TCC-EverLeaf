const express = require('express');
const router = express.Router();
const bcrypt = require('bcrypt');
const Usuario = require('../models/Usuario');

router.post('/', async (req, res) => {
    try {
        const { email, senha, telefone } = req.body;

        // 1. Criptografia da Senha
        const salt = await bcrypt.genSalt(10);
        const senhaHash = await bcrypt.hash(senha, salt);

        // 2. Criação do Usuário no Banco de Dados
        const novoUsuario = await Usuario.create({
            email,
            senha: senhaHash, // Salva o hash
            telefone
        });

        return res.status(201).json({
            mensagem: 'Usuário cadastrado com sucesso e senha criptografada!',
            usuario: {
                id: novoUsuario.id,
                email: novoUsuario.email
            }
        });

    } catch (error) {
        if (error.name === 'SequelizeUniqueConstraintError') {
            return res.status(400).json({
                mensagem: 'Erro: Este e-mail já está em uso.'
            });
        }
        
        console.error('Erro no processamento do cadastro:', error);
        return res.status(500).json({
            mensagem: 'Erro interno no servidor ao tentar cadastrar o usuário.'
        });
    }
});

module.exports = router;