import { Server as SocketIOServer, Socket } from 'socket.io';
import { notificationService } from '../services/notificationService';

export function setupNotificationHandlers(io: SocketIOServer) {
  io.on('connection', (socket: Socket) => {
    console.log('Socket connected:', socket.id);

    // Join seller room
    socket.on('join:seller', (sellerId: number) => {
      socket.join(`seller:${sellerId}`);
      console.log(`Socket ${socket.id} joined seller room: ${sellerId}`);
    });

    // Leave seller room
    socket.on('leave:seller', (sellerId: number) => {
      socket.leave(`seller:${sellerId}`);
      console.log(`Socket ${socket.id} left seller room: ${sellerId}`);
    });

    // Mark notification as read
    socket.on('notification:read', (notificationId: string) => {
      // In a real app, you might want to persist this to the database
      console.log(`Notification ${notificationId} marked as read by ${socket.id}`);
    });

    socket.on('disconnect', () => {
      console.log('Socket disconnected:', socket.id);
    });
  });
}

