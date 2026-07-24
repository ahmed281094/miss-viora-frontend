import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { AddToCartPayload, CartItem } from '../features/store/cart/types'

type CartState = {
  items: CartItem[]
  addItem: (payload: AddToCartPayload) => void
  removeItem: (id: string) => void
  increaseQuantity: (id: string) => void
  decreaseQuantity: (id: string) => void
  clearCart: () => void
}

function toNumber(value: number | string | undefined | null): number {
  if (value === null || value === undefined || value === '') {
    return 0
  }

  const num = Number(value)

  return Number.isFinite(num) ? num : 0
}

function cartItemId(productId: string, selectedSize: string, selectedColor: string): string {
  return `${productId}|${selectedSize}|${selectedColor}`
}

function buildCartItem(payload: AddToCartPayload): CartItem {
  const { product, quantity = 1, selectedSize, selectedColor } = payload

  const discountPrice = toNumber(product.discountPrice)
  const priceValue = toNumber(product.price)
  const effectivePrice = discountPrice > 0 ? discountPrice : priceValue
  const originalPrice = discountPrice > 0 ? priceValue : null
  const stock = toNumber(product.stock)
  const image = product.images?.[0] ?? '/product-placeholder.svg'
  const safeQuantity = Math.min(Math.max(1, toNumber(quantity)), stock)

  return {
    id: cartItemId(product.id, selectedSize, selectedColor),
    productId: product.id,
    title: product.title,
    image,
    price: effectivePrice,
    originalPrice,
    stock,
    selectedSize,
    selectedColor,
    quantity: safeQuantity,
  }
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      addItem: (payload) => {
        const newItem = buildCartItem(payload)
        const existing = get().items.find((item) => item.id === newItem.id)

        if (existing) {
          const nextQuantity = Math.min(existing.quantity + newItem.quantity, existing.stock)

          set((state) => ({
            items: state.items.map((item) =>
              item.id === newItem.id ? { ...item, quantity: nextQuantity } : item,
            ),
          }))
        } else {
          set((state) => ({ items: [...state.items, newItem] }))
        }
      },
      removeItem: (id) =>
        set((state) => ({
          items: state.items.filter((item) => item.id !== id),
        })),
      increaseQuantity: (id) =>
        set((state) => ({
          items: state.items.map((item) =>
            item.id === id ? { ...item, quantity: Math.min(item.quantity + 1, item.stock) } : item,
          ),
        })),
      decreaseQuantity: (id) =>
        set((state) => ({
          items: state.items
            .map((item) => (item.id === id ? { ...item, quantity: Math.max(0, item.quantity - 1) } : item))
            .filter((item) => item.quantity > 0),
        })),
      clearCart: () => set({ items: [] }),
    }),
    {
      name: 'cart-store',
    },
  ),
)

export function useCart() {
  const items = useCartStore((state) => state.items)
  const addItem = useCartStore((state) => state.addItem)
  const removeItem = useCartStore((state) => state.removeItem)
  const increaseQuantity = useCartStore((state) => state.increaseQuantity)
  const decreaseQuantity = useCartStore((state) => state.decreaseQuantity)
  const clearCart = useCartStore((state) => state.clearCart)

  return { items, addItem, removeItem, increaseQuantity, decreaseQuantity, clearCart }
}

export function useCartTotalItems(): number {
  return useCartStore((state) => state.items.reduce((sum, item) => sum + item.quantity, 0))
}

export function useCartSubtotal(): number {
  return useCartStore((state) =>
    state.items.reduce((sum, item) => sum + item.price * item.quantity, 0),
  )
}
