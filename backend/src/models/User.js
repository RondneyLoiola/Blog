const mongoose = require('mongoose')
const bcrypt = require("bcrypt")

const userSchema = new mongoose.Schema({
    nome: {
        type: String,
        required: [true, 'Nome é obrigatório'],
        trim: true
    },
    email: {
        type: String,
        required: [true, 'Email é obrigatório'],
        unique: true,
        lowercase: true,
        trim: true
    },
    senha: {
        type: String,
        required: [true, 'Senha é obrigatória'],
        minlength: 6
    },
    dataCriacao: {
        type: Date,
        default: Date.now
    }
})

//Hash da senha antes de salvar
userSchema.pre('save', async function(next) {
    if(!this.isModified("senha")) return next()
    
    this.senha = await bcrypt.hash(this.senha, 10)
    next()
})

//Método para comparar senhas
userSchema.methods.compararSenha = async function(senhaInformada){
    return await bcrypt.compare(senhaInformada, this.senha)
}

module.exports = mongoose.model("User", userSchema)