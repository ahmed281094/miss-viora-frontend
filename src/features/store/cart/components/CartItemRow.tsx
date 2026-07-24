import { Link } from 'react-router-dom'
import { Trash2, Minus, Plus } from 'lucide-react'
import { useCartStore } from '../../../../store/cart'
import type { CartItem } from '../types'
import { formatCurrency } from '../../../../utils/format'

export function CartItemRow({ item }: { item: CartItem }) {
  const removeItem = useCartStore((state) => state.removeItem)
  const increaseQuantity = useCartStore((state) => state.increaseQuantity)
  const decreaseQuantity = useCartStore((state) => state.decreaseQuantity)

  const lineTotal = item.price * item.quantity
  const isAtMax = item.quantity >= item.stock

  return (
    <div className="flex items-center gap-3 py-4 sm:gap-6 sm:py-5">
      <Link to={`/products/${item.productId}`} className="flex-shrink-0">
        <img src={item.image} alt={item.title} className="h-16 w-16 rounded-[16px] object-cover sm:h-20 sm:w-20" />
      </Link>

      <div className="flex flex-1 min-w-0">
        <div className="flex flex-col">
          <Link
            to={`/products/${item.productId}`}
            className="text-base font-semibold text-stone-900 hover:text-stone-700 sm:text-lg"
          >
            {item.title}
          </Link>
          <div className="mt-1 flex flex-wrap gap-2 text-xs text-stone-500 sm:text-sm">
            {item.selectedSize ? <span>Size: {item.selectedSize}</span> : null}
            {item.selectedColor ? <span>Color: {item.selectedColor}</span> : null}
          </div>
        </div>
      </div>

      <div className="flex w-20 shrink-0 flex-col items-end gap-1 sm:w-28">
        {item.originalPrice ? (
          <span className="text-xs text-stone-400 line-through sm:text-sm">{formatCurrency(item.originalPrice)}</span>
        ) : null}
        <span className="text-sm font-semibold text-stone-900 sm:text-base">{formatCurrency(item.price)}</span>
      </div>

      <div className="flex w-24 shrink-0 items-center justify-end gap-1 sm:w-32 sm:gap-2">
        <button
          type="button"
          onClick={() => decreaseQuantity(item.id)}
          className="flex h-7 w-7 items-center justify-center rounded-full border border-stone-300 text-stone-700 text-xs transition hover:bg-stone-100 sm:h-8 sm:w-8 sm:text-base"
          aria-label="Decrease quantity"
        >
          <Minus size={14} />
        </button>
        <span className="w-6 text-center text-xs font-medium text-stone-900 sm:w-8 sm:text-sm">{item.quantity}</span>
        <button
          type="button"
          onClick={() => increaseQuantity(item.id)}
          disabled={isAtMax}
          className="flex h-7 w-7 items-center justify-center rounded-full border border-stone-300 text-stone-700 text-xs transition hover:bg-stone-100 disabled:cursor-not-allowed disabled:opacity-50 sm:h-8 sm:w-8 sm:text-base"
          aria-label="Increase quantity"
        >
          <Plus size={14} />
        </button>
      </div>

      <div className="w-16 text-right sm:w-24">
        <span className="text-sm font-semibold text-stone-900 sm:text-base">{formatCurrency(lineTotal)}</span>
      </div>

      <button
        type="button"
        onClick={() => removeItem(item.id)}
        className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-stone-400 transition hover:bg-rose-50 hover:text-rose-600 sm:h-8 sm:w-8"
        aria-label="Remove item"
      >
        <Trash2 size={16} />
      </button>
    </div>
  )
}
