import mongoose, { Document, Schema } from 'mongoose';
import { MockUserModel } from '@/lib/mockdb';
import { isUsingMockDB } from '@/lib/mongodb';

export interface IUser extends Document {
  username: string;
  email: string;
  password: string;
  avatar?: string;
  age: number;
  preferences?: string;
  subscription: {
    type: 'free' | 'premium' | 'yearly';
    status: 'active' | 'cancelled' | 'expired';
    startDate?: Date;
    endDate?: Date;
    stripeCustomerId?: string;
    stripeSubscriptionId?: string;
  };
  settings: {
    theme: 'light' | 'dark';
    language: string;
    notifications: {
      messages: boolean;
      updates: boolean;
      marketing: boolean;
    };
    privacy: {
      profileVisible: boolean;
      dataCollection: boolean;
      analytics: boolean;
    };
  };
  ageVerified: boolean;
  lastLogin?: Date;
  createdAt: Date;
  updatedAt: Date;
}

const UserSchema = new Schema<IUser>({
  username: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    minlength: 3,
    maxlength: 30
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true
  },
  password: {
    type: String,
    required: true,
    minlength: 6
  },
  avatar: {
    type: String,
    default: null
  },
  age: {
    type: Number,
    required: true,
    min: 18,
    max: 100
  },
  preferences: {
    type: String,
    enum: ['none', 'romantic', 'playful', 'intellectual', 'adventurous'],
    default: 'none'
  },
  subscription: {
    type: {
      type: String,
      enum: ['free', 'premium', 'yearly'],
      default: 'free'
    },
    status: {
      type: String,
      enum: ['active', 'cancelled', 'expired'],
      default: 'active'
    },
    startDate: Date,
    endDate: Date,
    stripeCustomerId: String,
    stripeSubscriptionId: String
  },
  settings: {
    theme: {
      type: String,
      enum: ['light', 'dark'],
      default: 'light'
    },
    language: {
      type: String,
      default: 'english'
    },
    notifications: {
      messages: {
        type: Boolean,
        default: true
      },
      updates: {
        type: Boolean,
        default: true
      },
      marketing: {
        type: Boolean,
        default: false
      }
    },
    privacy: {
      profileVisible: {
        type: Boolean,
        default: false
      },
      dataCollection: {
        type: Boolean,
        default: true
      },
      analytics: {
        type: Boolean,
        default: true
      }
    }
  },
  ageVerified: {
    type: Boolean,
    required: true,
    default: false
  },
  lastLogin: Date
}, {
  timestamps: true
});

// Index for performance
UserSchema.index({ email: 1 });
UserSchema.index({ username: 1 });

const MongoUser = mongoose.models.User || mongoose.model<IUser>('User', UserSchema);

// Export a unified interface that works with both MongoDB and Mock DB
export default {
  async findOne(query: any) {
    if (isUsingMockDB()) {
      return await MockUserModel.findOne(query);
    }
    return await MongoUser.findOne(query).select('-password');
  },

  async findById(id: string) {
    if (isUsingMockDB()) {
      return await MockUserModel.findById(id);
    }
    return await MongoUser.findById(id).select('-password');
  },

  async create(userData: any) {
    if (isUsingMockDB()) {
      return await MockUserModel.create(userData);
    }
    const user = new MongoUser(userData);
    return await user.save();
  },

  async findByIdAndUpdate(id: string, update: any, options?: any) {
    if (isUsingMockDB()) {
      return await MockUserModel.findByIdAndUpdate(id, update);
    }
    return await MongoUser.findByIdAndUpdate(id, update, options);
  },

  // For password verification, we need the password field
  async findOneWithPassword(query: any) {
    if (isUsingMockDB()) {
      return await MockUserModel.findOne(query);
    }
    return await MongoUser.findOne(query);
  }
};