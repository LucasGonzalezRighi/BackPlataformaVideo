import mongoose from 'mongoose';
import { dbConfig } from '../config/dbConfig';

export const connectDatabase = async () => {
  try {
    await mongoose.connect(dbConfig.mongoUri);
    console.log('MongoDB conectado correctamente');
  } catch (error) {
    console.error('Error al conectar a MongoDB:', error);
    process.exit(1);
  }
};
