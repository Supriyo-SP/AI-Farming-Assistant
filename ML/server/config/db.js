const mongoose = require('mongoose');

const connectDB = async () => {
  const atlasUri = process.env.MONGODB_URI;
  const localUri = 'mongodb://127.0.0.1:27017/farm-ai';

  // Try Atlas (or provided URI) first when present
  if (atlasUri) {
    try {
      const conn = await mongoose.connect(atlasUri);
      console.log(`MongoDB Connected: ${conn.connection.host}`);
      return;
    } catch (err) {
      console.error(`Failed to connect to MONGODB_URI: ${err.message}`);
      if (process.env.NODE_ENV === 'production') {
        // In production we should fail fast
        process.exit(1);
      }
      console.warn('Falling back to local MongoDB...');
    }
  }

  // Fallback to local MongoDB
  try {
    const conn = await mongoose.connect(localUri);
    console.log(`MongoDB Connected (local): ${conn.connection.host}`);
  } catch (error) {
    console.error(`Error connecting to local MongoDB: ${error.message}`);
    if (process.env.NODE_ENV === 'production') {
      process.exit(1);
    }
  }
};

module.exports = connectDB;
