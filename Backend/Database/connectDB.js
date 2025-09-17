import mongoose from 'mongoose';

// ⚠️ NEVER expose credentials in code (use .env file instead)
const MONGO_URI = process.env.MONGO_URI || 'your-fallback-local-connection-uri';

export const connectDB = async () => {
  try {
    console.log('Connecting to MongoDB...');
    await mongoose.connect(MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('✅ MongoDB Connected');
  } catch (err) {
    console.error('❌ MongoDB connection error:', err.message);
    process.exit(1);
  }
};
