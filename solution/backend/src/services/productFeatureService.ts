import { LiveEvent } from '../models/LiveEvent';
import { Product } from '../models/Product';
import { getRedis } from '../config/redis';
import { Server as SocketIOServer } from 'socket.io';
import mongoose from 'mongoose';
import { notificationService } from './notificationService';

const CACHE_TTL = 5 * 60; // 5 minutes

export class ProductFeatureService {
  private io?: SocketIOServer;

  setSocketIO(io: SocketIOServer) {
    this.io = io;
  }

  async featureProduct(eventId: string, productId: number): Promise<any> {
    const redis = getRedis();
    
    // Check if event exists and is active
    const event = await LiveEvent.findById(eventId);

    if (!event) {
      throw new Error('Event not found');
    }

    if (event.status !== 'live') {
      throw new Error('Event is not active');
    }

    // Find product by productId and verify it belongs to event
    const product = await Product.findOne({ 
      productId,
      liveEventId: new mongoose.Types.ObjectId(eventId)
    });

    if (!product) {
      throw new Error('Product does not belong to this event');
    }

    // Unfeature current featured product if exists
    if (event.featuredProduct) {
      const currentProduct = await Product.findById(event.featuredProduct.productId);
      if (currentProduct) {
        currentProduct.featuredTime = null;
        await currentProduct.save();
      }
    }

    // Feature the new product
    product.featuredTime = new Date();
    await product.save();

    event.featuredProduct = {
      productId: product._id,
      featuredAt: new Date()
    };

    // Save event
    await event.save();

    // Cache the featured product
    const cacheKey = `featured:${eventId}`;
    await redis.set(cacheKey, JSON.stringify({
      productId: product.productId,
      name: product.name,
      price: product.price,
      salePrice: product.salePrice,
      thumbnail: product.thumbnail,
      featuredAt: event.featuredProduct.featuredAt
    }), { EX: CACHE_TTL });

    // Emit Socket.io event
    if (this.io) {
      this.io.to(`live-event:${eventId}`).emit('product:featured', {
        eventId,
        product: {
          productId: product.productId,
          name: product.name,
          price: product.price,
          salePrice: product.salePrice,
          thumbnail: product.thumbnail
        },
        featuredAt: event.featuredProduct.featuredAt
      });
    }

    // Emit notification
    notificationService.notifyProductFeatured({
      eventId,
      productId: product.productId,
      productName: product.name,
    });

    return {
      productId: product.productId,
      name: product.name,
      price: product.price,
      salePrice: product.salePrice,
      thumbnail: product.thumbnail,
      featuredAt: event.featuredProduct.featuredAt
    };
  }

  async unfeatureProduct(eventId: string, productId: number): Promise<void> {
    const redis = getRedis();

    const event = await LiveEvent.findById(eventId);

    if (!event) {
      throw new Error('Event not found');
    }

    // Find product by productId
    const product = await Product.findOne({ 
      productId,
      liveEventId: new mongoose.Types.ObjectId(eventId)
    });

    if (!product) {
      throw new Error('Product not found');
    }

    if (event.featuredProduct?.productId?.toString() !== product._id.toString()) {
      throw new Error('Product is not currently featured');
    }

    // Unfeature the product
    product.featuredTime = null;
    await product.save();

    event.featuredProduct = undefined;

    // Save event
    await event.save();

    // Remove from cache
    const cacheKey = `featured:${eventId}`;
    await redis.del(cacheKey);

    // Emit Socket.io event
    if (this.io) {
      this.io.to(`live-event:${eventId}`).emit('product:unfeatured', {
        eventId,
        productId
      });
    }
  }

  async getFeaturedProduct(eventId: string): Promise<any | null> {
    const redis = getRedis();

    // Try cache first
    const cacheKey = `featured:${eventId}`;
    const cached = await redis.get(cacheKey);
    
    if (cached) {
      return JSON.parse(cached);
    }

    // Fetch from database
    const event = await LiveEvent.findById(eventId);

    if (!event || !event.featuredProduct) {
      return null;
    }

    // Get the featured product
    const product = await Product.findById(event.featuredProduct.productId);

    if (!product) {
      return null;
    }

    const featuredProduct = {
      productId: product.productId,
      name: product.name,
      price: product.price,
      salePrice: product.salePrice,
      thumbnail: product.thumbnail,
      featuredAt: event.featuredProduct.featuredAt
    };

    // Cache the result
    await redis.set(cacheKey, JSON.stringify(featuredProduct), { EX: CACHE_TTL });

    return featuredProduct;
  }
}

export const productFeatureService = new ProductFeatureService();

