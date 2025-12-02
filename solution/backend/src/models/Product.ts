import mongoose, { Schema, Document } from 'mongoose';

export interface IProduct extends Document {
  productId: number;
  name: string;
  price: number;
  salePrice?: number;
  thumbnail?: string;
  description?: string;
  stock?: number;
  liveEventId?: mongoose.Types.ObjectId;
  featuredTime?: Date | null;
  salesCount: number;
  salesAmount: number;
}

const ProductSchema = new Schema<IProduct>({
  productId: { type: Number, required: true, unique: true, index: true },
  name: { type: String, required: true },
  price: { type: Number, required: true },
  salePrice: Number,
  thumbnail: String,
  description: String,
  stock: { type: Number, default: 0 },
  liveEventId: { type: Schema.Types.ObjectId, ref: 'LiveEvent', index: true },
  featuredTime: { type: Date, default: null },
  salesCount: { type: Number, default: 0 },
  salesAmount: { type: Number, default: 0 }
}, {
  timestamps: true
});

ProductSchema.index({ liveEventId: 1, productId: 1 });
ProductSchema.index({ featuredTime: 1 });

export const Product = mongoose.models.Product || mongoose.model<IProduct>('Product', ProductSchema);

