import mongoose from 'mongoose';

const uri = process.env.MONGODB_URI || "mongodb://localhost:27017/miniMern"

export async function connectDB() {
    try {
        await mongoose.connect(uri)
        console.log("Conectado a MongoDB")
    } catch (err) {
        console.error("Error al conectar a MongoDB:", err.message)
        process.exit(1)
    }
}