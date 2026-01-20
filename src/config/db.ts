import mongoose from "mongoose";

const connectDB = async (): Promise<void> => {
  const mongoURI = process.env.MONGO_URI;

  try {
    if (!mongoURI) {
      throw new Error("MONGO_URI is not defined");
    } else {
      const conn = await mongoose.connect(mongoURI);
      console.log(`MongoDB Connected: ${conn.connection.host}`);
    }
  } catch (error) {
    console.error(`X Erro ao conectar no MongoDB: ${error}`);
    process.exit(1);
  }
};

export default connectDB;
