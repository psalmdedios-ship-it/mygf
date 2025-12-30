import mongoose, { Document, Schema } from 'mongoose';
import { MockMessageModel } from '@/lib/mockdb';
import { isUsingMockDB } from '@/lib/mongodb';

export interface IMessage extends Document {
  conversationId: string;
  userId: mongoose.Types.ObjectId;
  characterId: mongoose.Types.ObjectId;
  content: string;
  sender: 'user' | 'ai';
  type: 'text' | 'image' | 'system';
  metadata?: {
    imageUrl?: string;
    imagePrompt?: string;
    aiModel?: string;
    responseTime?: number;
    sentiment?: string;
  };
  isRead: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const MessageSchema = new Schema<IMessage>({
  conversationId: {
    type: String,
    required: true,
    index: true
  },
  userId: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  characterId: {
    type: Schema.Types.ObjectId,
    ref: 'Character',
    required: true
  },
  content: {
    type: String,
    required: true,
    maxlength: 2000
  },
  sender: {
    type: String,
    enum: ['user', 'ai'],
    required: true
  },
  type: {
    type: String,
    enum: ['text', 'image', 'system'],
    default: 'text'
  },
  metadata: {
    imageUrl: String,
    imagePrompt: String,
    aiModel: String,
    responseTime: Number,
    sentiment: {
      type: String,
      enum: ['positive', 'negative', 'neutral', 'romantic', 'playful']
    }
  },
  isRead: {
    type: Boolean,
    default: false
  }
}, {
  timestamps: true
});

// Indexes for performance
MessageSchema.index({ conversationId: 1, createdAt: 1 });
MessageSchema.index({ userId: 1, createdAt: -1 });
MessageSchema.index({ characterId: 1, createdAt: -1 });

const MongoMessage = mongoose.models.Message || mongoose.model<IMessage>('Message', MessageSchema);

// Export a unified interface that works with both MongoDB and Mock DB
export default {
  async find(query: any) {
    if (isUsingMockDB()) {
      return await MockMessageModel.find(query);
    }
    return await MongoMessage.find(query).sort({ createdAt: -1 });
  },

  async create(messageData: any) {
    if (isUsingMockDB()) {
      return await MockMessageModel.create(messageData);
    }
    const message = new MongoMessage(messageData);
    return await message.save();
  }
};