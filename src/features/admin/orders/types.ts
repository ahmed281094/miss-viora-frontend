export type OrderStatus =
  | 'PENDING'
  | 'CONFIRMED'
  | 'SHIPPED'
  | 'DELIVERED'
  | 'CANCELLED'

export type OrderItemProduct = {
  id: string
  title: string
  slug: string
  price: string
  discountPrice: string
  images: string[]
}

export type OrderItem = {
  id: string
  quantity: number
  selectedSize?: string | null
  selectedColor?: string | null
  priceAtPurchase: string
  product: OrderItemProduct
}

export type Order = {
  id: string
  customerName: string
  phone: string
  city: string
  address: string
  notes?: string | null

  subtotal: string
  shipping: string
  total: string

  status: OrderStatus

  createdAt: string
  updatedAt: string

  orderItems: OrderItem[]
}

export type OrdersResponse = {
  success: boolean
  message: string
  data: Order[]
}

export type OrderResponse = {
  success: boolean
  message: string
  data: Order
}