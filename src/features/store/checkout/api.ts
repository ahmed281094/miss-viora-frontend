import api from '../../../lib/axios'

export type CheckoutProduct = {
  productId: string
  quantity: number
  selectedSize: string
  selectedColor: string
}

export type CreateOrderRequest = {
  customerName: string
  phone: string
  city: string
  address: string
  notes: string
  products: CheckoutProduct[]
}

export type CreateOrderResponse = {
  success: boolean
  message: string
  data: {
    id: string
    customerName: string
    phone: string
    city: string
    address: string
    notes?: string | null
    subtotal: string
    shipping: string
    total: string
    status: string
    createdAt: string
    updatedAt: string
  }
}

export async function createOrder(payload: CreateOrderRequest): Promise<CreateOrderResponse> {
  const response = await api.post<CreateOrderResponse>('/orders', payload)
  return response.data
}
