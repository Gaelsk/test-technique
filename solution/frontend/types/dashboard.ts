export interface DashboardStats {
  totalSales: number
  totalEvents: number
  productsSold: number
  totalRevenue: number
}

export interface SalesData {
  date: string
  sales: number
  orders: number
}

export interface Event {
  id: string
  title: string
  startTime: Date | string
  status: 'scheduled' | 'live' | 'ended'
  viewerCount?: number
}

export interface Product {
  id: string
  name: string
  sales: number
  revenue: number
  image?: string
}

export interface Notification {
  id: string
  title: string
  message: string
  type: 'info' | 'success' | 'warning' | 'error'
  timestamp: Date | string
  read?: boolean
}

