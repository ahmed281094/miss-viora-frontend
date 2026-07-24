import type { Product } from '../products/types'

export interface AddToCartPayload {
  product: Product
  quantity?: number
  selectedSize: string
  selectedColor: string
}

export interface CartItem {
  id: string
  productId: string
  title: string
  image: string
  price: number
  originalPrice: number | null
  stock: number
  selectedSize: string
  selectedColor: string
  quantity: number
}
