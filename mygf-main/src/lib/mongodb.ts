import mongoose from 'mongoose';
import { initializeMockData } from './mockdb';

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/mygf';

interface MongooseCache {
  conn: typeof mongoose | null;
  promise: Promise<typeof mongoose> | null;
  useMock: boolean;
}

/**
 * Global is used here to maintain a cached connection across hot reloads
 * in development. This prevents connections growing exponentially
 * during API Route usage.
 */
declare global {
  var mongoose: MongooseCache | undefined;
}

let cached: MongooseCache = global.mongoose || { conn: null, promise: null, useMock: false };

if (!global.mongoose) {
  global.mongoose = cached;
}

async function connectDB() {
  // If we're already using mock, return immediately
  if (cached.useMock) {
    return null;
  }

  if (cached.conn) {
    return cached.conn;
  }

  if (!cached.promise) {
    const opts = {
      bufferCommands: false,
      serverSelectionTimeoutMS: 5000, // 5 second timeout
    };

    cached.promise = mongoose.connect(MONGODB_URI, opts);
  }

  try {
    cached.conn = await cached.promise;
    console.log('✅ Connected to MongoDB');
    return cached.conn;
  } catch (e) {
    console.log('⚠️ MongoDB connection failed, falling back to mock database');
    console.log('🎭 Using in-memory database for demonstration');
    
    cached.promise = null;
    cached.useMock = true;
    
    // Initialize mock data
    initializeMockData();
    
    return null;
  }
}

export default connectDB;
export const isUsingMockDB = () => cached.useMock;