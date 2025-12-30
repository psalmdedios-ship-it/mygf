import mongoose, { Document, Schema } from 'mongoose';
import { MockCharacterModel } from '@/lib/mockdb';
import { isUsingMockDB } from '@/lib/mongodb';

export interface ICharacter extends Document {
  userId: mongoose.Types.ObjectId;
  name: string;
  personality: string;
  appearance: {
    hairColor: string;
    eyeColor: string;
    skinTone: string;
    bodyType: string;
    height: number;
    style: string;
  };
  interests: string[];
  backstory?: string;
  voiceType: string;
  relationshipStyle: string;
  image: string;
  isOnline: boolean;
  isPremium: boolean;
  lastMessage?: string;
  lastActive?: Date;
  conversationContext: {
    personality_traits: string[];
    memory_points: string[];
    relationship_level: number;
    mood: string;
  };
  createdAt: Date;
  updatedAt: Date;
}

const CharacterSchema = new Schema<ICharacter>({
  userId: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  name: {
    type: String,
    required: true,
    trim: true,
    maxlength: 50
  },
  personality: {
    type: String,
    required: true,
    enum: [
      'Sweet & Caring', 'Playful & Fun', 'Mysterious & Elegant', 'Adventurous & Bold',
      'Intellectual & Wise', 'Shy & Gentle', 'Confident & Flirty', 'Artistic & Creative'
    ]
  },
  appearance: {
    hairColor: {
      type: String,
      enum: ['blonde', 'brown', 'black', 'red', 'auburn'],
      required: true
    },
    eyeColor: {
      type: String,
      enum: ['blue', 'brown', 'green', 'hazel', 'gray'],
      required: true
    },
    skinTone: {
      type: String,
      enum: ['fair', 'medium', 'olive', 'dark'],
      default: 'medium'
    },
    bodyType: {
      type: String,
      enum: ['petite', 'average', 'curvy', 'athletic'],
      default: 'average'
    },
    height: {
      type: Number,
      min: 150,
      max: 180,
      default: 165
    },
    style: {
      type: String,
      enum: ['casual', 'elegant', 'sporty', 'gothic', 'bohemian'],
      default: 'casual'
    }
  },
  interests: [{
    type: String,
    enum: [
      'Reading', 'Music', 'Art', 'Travel', 'Cooking', 'Gaming', 'Sports', 'Movies',
      'Photography', 'Dancing', 'Writing', 'Science', 'Fashion', 'Nature', 'Technology'
    ]
  }],
  backstory: {
    type: String,
    maxlength: 1000
  },
  voiceType: {
    type: String,
    enum: ['sweet', 'sultry', 'playful', 'mature', 'gentle'],
    default: 'sweet'
  },
  relationshipStyle: {
    type: String,
    enum: ['romantic', 'playful', 'supportive', 'adventurous'],
    default: 'romantic'
  },
  image: {
    type: String,
    required: true
  },
  isOnline: {
    type: Boolean,
    default: true
  },
  isPremium: {
    type: Boolean,
    default: false
  },
  lastMessage: {
    type: String,
    maxlength: 500
  },
  lastActive: {
    type: Date,
    default: Date.now
  },
  conversationContext: {
    personality_traits: [{
      type: String
    }],
    memory_points: [{
      type: String
    }],
    relationship_level: {
      type: Number,
      min: 0,
      max: 100,
      default: 0
    },
    mood: {
      type: String,
      enum: ['happy', 'excited', 'romantic', 'playful', 'caring', 'mysterious'],
      default: 'happy'
    }
  }
}, {
  timestamps: true
});

// Indexes for performance
CharacterSchema.index({ userId: 1 });
CharacterSchema.index({ userId: 1, createdAt: -1 });

const MongoCharacter = mongoose.models.Character || mongoose.model<ICharacter>('Character', CharacterSchema);

// Export a unified interface that works with both MongoDB and Mock DB
export default {
  async find(query: any) {
    if (isUsingMockDB()) {
      return await MockCharacterModel.find(query);
    }
    return await MongoCharacter.find(query).sort({ createdAt: -1 });
  },

  async findOne(query: any) {
    if (isUsingMockDB()) {
      return await MockCharacterModel.findOne(query);
    }
    return await MongoCharacter.findOne(query);
  },

  async create(characterData: any) {
    if (isUsingMockDB()) {
      return await MockCharacterModel.create(characterData);
    }
    const character = new MongoCharacter(characterData);
    return await character.save();
  },

  async findOneAndUpdate(query: any, update: any, options?: any) {
    if (isUsingMockDB()) {
      return await MockCharacterModel.findOneAndUpdate(query, update);
    }
    return await MongoCharacter.findOneAndUpdate(query, update, options);
  },

  async findOneAndDelete(query: any) {
    if (isUsingMockDB()) {
      return await MockCharacterModel.findOneAndDelete(query);
    }
    return await MongoCharacter.findOneAndDelete(query);
  }
};