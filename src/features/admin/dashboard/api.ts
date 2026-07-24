import api from '../../../lib/axios'
import type { DashboardStatisticsResponse, RecentOrdersResponse } from './types'

export async function getDashboardStatistics(): Promise<DashboardStatisticsResponse> {
  const response = await api.get<DashboardStatisticsResponse>('/dashboard/statistics')
  return response.data
}

export async function getRecentOrders(): Promise<RecentOrdersResponse> {
  const response = await api.get<RecentOrdersResponse>('/dashboard/recent-orders')
  return response.data
}
