import { Server as SocketIOServer } from 'socket.io';

export interface Notification {
  id: string;
  type: 'new-order' | 'product-featured' | 'viewer-joined' | 'low-stock';
  title: string;
  message: string;
  data?: any;
  timestamp: Date;
  userId?: number;
  eventId?: string;
}

export class NotificationService {
  private io?: SocketIOServer;

  setSocketIO(io: SocketIOServer) {
    this.io = io;
  }

  private emitNotification(notification: Notification, targetRoom?: string) {
    if (!this.io) return;

    const notificationData = {
      ...notification,
      timestamp: notification.timestamp.toISOString(),
    };

    if (targetRoom) {
      // Emit to specific room (e.g., seller room, event room)
      this.io.to(targetRoom).emit('notification', notificationData);
    } else {
      // Emit to all connected clients
      this.io.emit('notification', notificationData);
    }
  }

  notifyNewOrder(orderData: {
    orderId: string;
    eventId: string;
    sellerId: number;
    total: number;
  }) {
    const notification: Notification = {
      id: `order-${orderData.orderId}`,
      type: 'new-order',
      title: 'Nouvelle commande reçue',
      message: `Commande #${orderData.orderId} d'un montant de €${orderData.total.toFixed(2)}`,
      data: orderData,
      timestamp: new Date(),
      userId: orderData.sellerId,
      eventId: orderData.eventId,
    };

    this.emitNotification(notification, `seller:${orderData.sellerId}`);
  }

  notifyProductFeatured(productData: {
    eventId: string;
    productId: number;
    productName: string;
  }) {
    const notification: Notification = {
      id: `featured-${productData.eventId}-${productData.productId}`,
      type: 'product-featured',
      title: 'Produit mis en avant',
      message: `${productData.productName} a été mis en avant`,
      data: productData,
      timestamp: new Date(),
      eventId: productData.eventId,
    };

    // Emit to all connected clients
    this.emitNotification(notification);
    // Emit to specific room (e.g., seller room, event room)
    this.emitNotification(notification, `live-event:${productData.eventId}`);
  }

  notifyViewerJoined(eventData: {
    eventId: string;
    sellerId: number;
    viewerCount: number;
  }) {
    const notification: Notification = {
      id: `viewer-${eventData.eventId}-${Date.now()}`,
      type: 'viewer-joined',
      title: 'Nouveau spectateur',
      message: `Un nouveau spectateur a rejoint. Total: ${eventData.viewerCount}`,
      data: eventData,
      timestamp: new Date(),
      userId: eventData.sellerId,
      eventId: eventData.eventId,
    };

    this.emitNotification(notification, `seller:${eventData.sellerId}`);
  }

  notifyLowStock(productData: {
    productId: number;
    productName: string;
    stock: number;
    sellerId: number;
  }) {
    const notification: Notification = {
      id: `low-stock-${productData.productId}`,
      type: 'low-stock',
      title: 'Stock faible',
      message: `${productData.productName} - Il ne reste que ${productData.stock} unité(s)`,
      data: productData,
      timestamp: new Date(),
      userId: productData.sellerId,
    };

    this.emitNotification(notification, `seller:${productData.sellerId}`);
  }
}

export const notificationService = new NotificationService();

