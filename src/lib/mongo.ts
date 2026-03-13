import mongoose from "mongoose";

const MONGO_URI = "mongodb://127.0.0.1:27017/shopping-list";

export const connectMongo = async () => {
  try {
    await mongoose.connect(MONGO_URI);
    console.log("MongoDB conectado!");
  } catch (error) {
    console.error("Erro ao conectar MongoDB", error);
    process.exit(1);
  }
};