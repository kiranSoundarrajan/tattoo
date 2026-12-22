// src/config/database.ts
import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

const connectDB = async (): Promise<typeof mongoose> => {
  const mongoUri =
    process.env.MONGODB_URI?.trim() || 'mongodb://127.0.0.1:27017/tattoo_shop';

  try {
    const conn = await mongoose.connect(mongoUri);
    console.log(`MongoDB connected: ${conn.connection.host}/${conn.connection.name}`);
    return conn;
  } catch (error) {
    console.error('Unable to connect to MongoDB:', error);
    throw error;
  }
};

export default connectDB;
