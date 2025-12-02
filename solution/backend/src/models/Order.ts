import mongoose, { Schema, Document } from 'mongoose';

export interface IOrder extends Document {
  orderId: string;
  liveEventId: mongoose.Types.ObjectId;
  sellerId: number;
  userId: number;
  items: Array<{
    productId: number;
    quantity: number;
    price: number;
  }>;
  total: number;
  status: 'pending' | 'completed' | 'cancelled';
  createdAt: Date;
}

const OrderSchema = new Schema<IOrder>({
  orderId: { type: String, required: true, unique: true, index: true },
  liveEventId: { type: Schema.Types.ObjectId, required: true, ref: 'LiveEvent', index: true },
  sellerId: { type: Number, required: true, index: true },
  userId: { type: Number, required: true, index: true },
  items: [{
    productId: Number,
    quantity: Number,
    price: Number
  }],
  total: { type: Number, required: true },
  status: {
    type: String,
    enum: ['pending', 'completed', 'cancelled'],
    default: 'pending',
    index: true
  },
  createdAt: { type: Date, default: Date.now, index: true }
}, {
  timestamps: true
});

OrderSchema.index({ liveEventId: 1, sellerId: 1 });
OrderSchema.index({ liveEventId: 1, status: 1 });
OrderSchema.index({ sellerId: 1, createdAt: -1 });

export const Order = mongoose.models.Order || mongoose.model<IOrder>('Order', OrderSchema);

