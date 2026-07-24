import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import type { OrdersResponse, OrderResponse, OrderStatus } from './types'
import * as api from './api'

export const orderKeys = {
  all: ['orders'] as const,
  lists: () => [...orderKeys.all, 'list'] as const,
  list: () => [...orderKeys.lists()] as const,
  details: () => [...orderKeys.all, 'detail'] as const,
  detail: (id: string) => [...orderKeys.details(), id] as const,
}

export const useOrders = () => {
  return useQuery<OrdersResponse>({
    queryKey: orderKeys.list(),
    queryFn: () => api.getOrders(),
    staleTime: 60_000,
  })
}

export const useOrder = (id?: string) => {
  return useQuery<OrderResponse>({
    queryKey: orderKeys.detail(id ?? 'unknown'),
    queryFn: () => api.getOrderById(id ?? ''),
    enabled: Boolean(id),
    staleTime: 60_000,
  })
}

export const useUpdateOrderStatus = () => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ id, status }: { id: string; status: OrderStatus }) => api.updateOrderStatus(id, status),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: orderKeys.lists() })
      qc.invalidateQueries({ queryKey: orderKeys.all })
    },
  })
}
