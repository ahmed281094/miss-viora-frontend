import { ShoppingCart } from 'lucide-react'
import { Link } from 'react-router-dom'

export function EmptyCart() {
  return (
    <div className="flex flex-col items-center justify-center gap-6 rounded-[28px] border border-stone-200 bg-white p-10 text-center shadow-sm">
      <div className="flex h-20 w-20 items-center justify-center rounded-full bg-stone-100">
        <ShoppingCart className="h-10 w-10 text-stone-400" />
      </div>
      <div>
        <h3 className="text-lg font-semibold text-stone-900">Your cart is empty</h3>
        <p className="mt-2 text-sm text-stone-500">Looks like you haven't added anything yet.</p>
      </div>
      <Link
        to="/products"
        className="rounded-full bg-stone-900 px-6 py-3 text-sm font-medium text-white transition hover:bg-stone-700"
      >
        Continue shopping
      </Link>
    </div>
  )
}
