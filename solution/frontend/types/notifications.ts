export interface Notification {
  id: string;
  type: 'new-order' | 'product-featured' | 'viewer-joined' | 'low-stock';
  title: string;
  message: string;
  data?: any;
  timestamp: string;
  userId?: number;
  eventId?: string;
  read?: boolean;
}

export interface NotificationGroup {
  type: Notification['type'];
  notifications: Notification[];
  count: number;
}

