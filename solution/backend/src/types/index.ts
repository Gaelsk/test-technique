export interface LiveEvent {
  _id: string;
  title: string;
  description?: string;
  startTime: Date;
  endTime?: Date;
  status: 'scheduled' | 'live' | 'ended';
  participants: Participant[];
  productIds: string[];
  featuredProduct?: {
    productId: string;
    featuredAt: Date;
  };
  viewerCount: number;
  totalSales: number;
}

export interface Participant {
  sellerId: number;
  storeName: string;
  sellerName: string;
  status: string;
}

export interface Product {
  _id: string;
  productId: number;
  name: string;
  price: number;
  salePrice?: number;
  thumbnail?: string;
  description?: string;
  stock?: number;
  liveEventId?: string;
  featuredTime?: Date | null;
  salesCount: number;
  salesAmount: number;
}

export interface Order {
  _id: string;
  orderId: string;
  liveEventId: string;
  sellerId: number;
  userId: number;
  items: OrderItem[];
  total: number;
  status: 'pending' | 'completed' | 'cancelled';
  createdAt: Date;
}

export interface OrderItem {
  productId: number;
  quantity: number;
  price: number;
}

export interface LiveEventStats {
  totalViewers: number;
  totalSales: number;
  totalProducts: number;
  participants: ParticipantStats[];
}

export interface ParticipantStats {
  sellerId: number;
  sales: number;
}

export interface RateLimitConfig {
  windowMs: number;
  maxRequests: number;
  level: 'strict' | 'normal' | 'loose';
}

export interface RateLimitStats {
  ip: string;
  userId?: number;
  violations: number;
  bannedUntil?: Date;
  requests: number;
}

