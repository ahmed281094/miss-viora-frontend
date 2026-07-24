import { useQuery } from '@tanstack/react-query'
import { getDashboardStatistics, getRecentOrders } from './api'

export const dashboardKeys = {
  all: ['dashboard'] as const,
  statistics: () => [...dashboardKeys.all, 'statistics'] as const,
  recentOrders: () => [...dashboardKeys.all, 'recentOrders'] as const,
}

export function useDashboardStatistics() {
  return useQuery({
    queryKey: dashboardKeys.statistics(),
    queryFn: async () => {
      const response = await getDashboardStatistics()
      return response.data
    },
    staleTime: 60_000,
  })
}

export function useRecentOrders() {
  return useQuery({
    queryKey: dashboardKeys.recentOrders(),
    queryFn: async () => {
      const response = await getRecentOrders()
      return response.data
    },
    staleTime: 60_000,
  })
}
