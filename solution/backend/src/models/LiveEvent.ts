import mongoose, { Schema, Document } from 'mongoose';

export interface ILiveEvent extends Document {
  title: string;
  description?: string;
  startTime: Date;
  endTime?: Date;
  status: 'scheduled' | 'live' | 'ended';
  participants: Array<{
    sellerId: number;
    storeName: string;
    sellerName: string;
    status: string;
  }>;
  productIds: mongoose.Types.ObjectId[];
  featuredProduct?: {
    productId: mongoose.Types.ObjectId;
    featuredAt: Date;
  };
  viewerCount: number;
  totalSales: number;
}

const LiveEventSchema = new Schema<ILiveEvent>({
  title: { type: String, required: true },
  description: String,
  startTime: { type: Date, required: true },
  endTime: Date,
  status: {
    type: String,
    enum: ['scheduled', 'live', 'ended'],
    default: 'scheduled',
    index: true
  },
  participants: [{
    sellerId: { type: Number, required: true, index: true },
    storeName: String,
    sellerName: String,
    status: String
  }],
  productIds: [{ type: Schema.Types.ObjectId, ref: 'Product', index: true }],
  featuredProduct: {
    productId: { type: Schema.Types.ObjectId, ref: 'Product' },
    featuredAt: Date
  },
  viewerCount: { type: Number, default: 0 },
  totalSales: { type: Number, default: 0 }
}, {
  timestamps: true
});

LiveEventSchema.index({ status: 1, startTime: -1 });
LiveEventSchema.index({ productIds: 1 });

export const LiveEvent = mongoose.models.LiveEvent || mongoose.model<ILiveEvent>('LiveEvent', LiveEventSchema);

