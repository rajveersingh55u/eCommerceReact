import mongoose from 'mongoose';
import dotenv from 'dotenv';

// Load environment variables specifically for this file
dotenv.config();

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB Connected: successfully');
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1); // Stop the server if the database fails to connect
  }
};

export { connectDB };