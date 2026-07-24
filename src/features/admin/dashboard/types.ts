export type DashboardStatisticsData = {
  totalProducts: number
  totalCategories: number
  totalOrders: number
  pendingOrders: number
  deliveredOrders: number
  totalRevenue: number
}

export type DashboardStatisticsResponse = {
  success: boolean
  message: string
  data: DashboardStatisticsData
}

export type RecentOrderItem = {
  id: string | number
  customerName: string
  phone: string
  city: string
  total: number
  status: string
  createdAt: string
}

export type RecentOrdersResponse = {
  success: boolean
  message: string
  data: RecentOrderItem[]
}
