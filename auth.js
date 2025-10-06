// Exemplo de código no backend: middleware/auth.js

const jwt = require('jsonwebtoken');
// Garanta que o .env está sendo carregado ANTES de tudo (ex: no seu server.js)
// require('dotenv').config();

module.exports = (req, res, next) => {
    // 1. Extrai o token do cabeçalho "Authorization"
    const authHeader = req.headers.authorization;
    
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        // Se o cabeçalho não estiver presente ou não for "Bearer", rejeita.
        return res.status(401).json({ mensagem: 'Acesso negado. Token não fornecido.' });
    }

    const token = authHeader.split(' ')[1]; // Pega a parte do token (depois de "Bearer ")

    try {
        // 2. Tenta verificar o token usando a CHAVE SECRETA
        // Use a mesma chave usada para assinar em login.js
        const decoded = jwt.verify(token, process.env.JWT_SECRET || 'sua_chave_secreta_padrao');
        
        // 3. Adiciona as informações do usuário à requisição (ex: userId)
        req.userId = decoded.userId; 
        
        // 4. Se tudo deu certo, passa para a próxima função (listarHabitos)
        next();
    } catch (error) {
        // Se a verificação falhar (chave errada, token expirado, etc.)
        console.error('Falha na verificação do JWT:', error.message);
        return res.status(401).json({ mensagem: 'Token inválido ou expirado.' });
    }
};