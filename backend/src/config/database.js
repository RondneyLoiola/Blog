//COnfig do banco de dados

const mongoose = require("mongoose")

const conectarDB = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URL)
        console.log("MongoDB conectado com sucesso!")
    } catch (err) {
        console.error("Erro ao conectar no mongoDB", err)
        process.exit(1)
    }
}

module.exports = conectarDB