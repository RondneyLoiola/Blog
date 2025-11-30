const jwt = require("jsonwebtoken")
const User = require("../models/User")

const auth = async (req, res, next) => {
    try {
        // pegar token do header
        const token = req.header("Authorization")?.replace("Bearer ", "")

        if(!token) {
            return res.status(401).json({erro : "Acesso negado. Token não fornecido"})
        }
        
        // verificar token
        const decoded = jwt.verify(token, process.env.JWT_SECRET)

        // buscar usuário
        const user = await User.findById(decoded.id)

        if(!user) {
            return res.status(401).json({ erro: 'Token inválido.' });
        }

        req.user = user
        next()
    } catch (error) {
        res.status(401).json({erro: "Token inválido"})
    }
}

module.exports = auth