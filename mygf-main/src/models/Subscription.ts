import mongoose, { Document, Schema } from 'mongoose';

export interface ISubscription extends Document {
  userId: mongoose.Types.ObjectId;
  planType: 'free' | 'premium' | 'yearly';
  status: 'active' | 'cancelled' | 'expired' | 'past_due';
  stripeCustomerId: string;
  stripeSubscriptionId?: string;
  stripePriceId: string;
  currentPeriodStart: Date;
  currentPeriodEnd: Date;
  cancelAtPeriodEnd: boolean;
  canceledAt?: Date;
  trialStart?: Date;
  trialEnd?: Date;
  paymentHistory: {
    amount: number;
    currency: string;
    status: 'succeeded' | 'failed' | 'pending';
    stripePaymentIntentId: string;
    paidAt: Date;
  }[];
  features: {
    unlimitedChats: boolean;
    premiumCharacters: boolean;
    imageRequests: boolean;
    prioritySupport: boolean;
    customCharacters: boolean;
    voiceMessages: boolean;
  };
  createdAt: Date;
  updatedAt: Date;
}

const SubscriptionSchema = new Schema<ISubscription>({
  userId: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    unique: true
  },
  planType: {
    type: String,
    enum: ['free', 'premium', 'yearly'],
    required: true,
    default: 'free'
  },
  status: {
    type: String,
    enum: ['active', 'cancelled', 'expired', 'past_due'],
    required: true,
    default: 'active'
  },
  stripeCustomerId: {
    type: String,
    required: true
  },
  stripeSubscriptionId: {
    type: String,
    sparse: true
  },
  stripePriceId: {
    type: String,
    required: true
  },
  currentPeriodStart: {
    type: Date,
    required: true
  },
  currentPeriodEnd: {
    type: Date,
    required: true
  },
  cancelAtPeriodEnd: {
    type: Boolean,
    default: false
  },
  canceledAt: Date,
  trialStart: Date,
  trialEnd: Date,
  paymentHistory: [{
    amount: {
      type: Number,
      required: true
    },
    currency: {
      type: String,
      required: true,
      default: 'usd'
    },
    status: {
      type: String,
      enum: ['succeeded', 'failed', 'pending'],
      required: true
    },
    stripePaymentIntentId: {
      type: String,
      required: true
    },
    paidAt: {
      type: Date,
      required: true
    }
  }],
  features: {
    unlimitedChats: {
      type: Boolean,
      default: false
    },
    premiumCharacters: {
      type: Boolean,
      default: false
    },
    imageRequests: {
      type: Boolean,
      default: false
    },
    prioritySupport: {
      type: Boolean,
      default: false
    },
    customCharacters: {
      type: Boolean,
      default: false
    },
    voiceMessages: {
      type: Boolean,
      default: false
    }
  }
}, {
  timestamps: true
});

// Indexes for performance
SubscriptionSchema.index({ userId: 1 });
SubscriptionSchema.index({ stripeCustomerId: 1 });
SubscriptionSchema.index({ stripeSubscriptionId: 1 });
SubscriptionSchema.index({ status: 1, currentPeriodEnd: 1 });

export default mongoose.models.Subscription || mongoose.model<ISubscription>('Subscription', SubscriptionSchema);