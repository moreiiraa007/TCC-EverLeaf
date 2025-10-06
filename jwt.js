// backend/config/jwt.js

// ⚠️ IMPORTANTE: Mude esta chave secreta para uma string longa,
// aleatória e complexa quando o projeto for para produção.
module.exports = {
    secret: 'CHAVE_MUITO_SECRETA_E_GRANDE_PARA_ASSINATURA_JWT_DO_EVERLEAF', 
    expiresIn: '1d' // O token expira em 1 dia
};