import { Link, Outlet } from 'react-router-dom'
import { ShoppingCart } from 'lucide-react'
import { useCartTotalItems } from '../store/cart'

export function StoreLayout() {
  const totalItems = useCartTotalItems()

  return (
    <div>
      <header className="sticky top-0 z-10 border-b border-stone-200 bg-white/80 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <Link to="/" className="flex items-center">
            <img
              src="/logo.jpg"
              alt="Miss Viora"
              className="h-10 w-auto object-contain"
            />
          </Link>
          <Link to="/cart" className="relative flex items-center gap-2 rounded-full border border-stone-300 px-4 py-2 text-sm font-medium text-stone-700 transition hover:border-stone-900 hover:text-stone-900">
            <ShoppingCart size={18} />
            <span>Cart</span>
            {totalItems > 0 ? (
              <span className="flex h-5 min-w-[20px] items-center justify-center rounded-full bg-stone-900 px-1.5 text-xs font-semibold text-white">
                {totalItems}
              </span>
            ) : null}
          </Link>
        </div>
      </header>
      <Outlet />
    </div>
  )
}
