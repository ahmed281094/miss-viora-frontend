import api from '../../../lib/axios'
import type { OrdersResponse, OrderResponse, OrderStatus } from './types'

export const getOrders = async (): Promise<OrdersResponse> => {
  const res = await api.get<OrdersResponse>('/orders')
  return res.data
}

export const getOrderById = async (id: string): Promise<OrderResponse> => {
  const res = await api.get<OrderResponse>(`/orders/${id}`)
  return res.data
}

export const updateOrderStatus = async (id: string, status: OrderStatus) => {
  const res = await api.patch(`/orders/${id}/status`, { status })
  return res.data
}
