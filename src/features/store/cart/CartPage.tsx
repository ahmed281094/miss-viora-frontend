import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useCart, useCartTotalItems, useCartSubtotal } from '../../../store/cart'
import { CartItemRow } from './components/CartItemRow'
import { EmptyCart } from './components/EmptyCart'
import { formatCurrency } from '../../../utils/format'
import { ConfirmationModal } from '../../../components/ConfirmationModal'
import { Seo } from '../../../components/Seo'

function CartPage() {
  const { items, clearCart } = useCart()
  const totalItems = useCartTotalItems()
  const subtotal = useCartSubtotal()
  const [clearConfirmOpen, setClearConfirmOpen] = useState(false)

  if (items.length === 0) {
    return (
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 py-8 sm:px-6 lg:px-8">
        <Seo title="Cart" description="Review your Miss Viora cart. See your selected items, update quantities, and proceed to checkout." />
        <h1 className="text-3xl font-semibold text-stone-900">Your cart</h1>
        <EmptyCart />
      </div>
    )
  }

  return (
    <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 py-8 sm:px-6 lg:px-8">
      <Seo title="Cart" description="Review your Miss Viora cart. See your selected items, update quantities, and proceed to checkout." />
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-semibold text-stone-900">Your cart</h1>
        <Link
          to="/products"
          className="text-sm font-medium text-stone-700 transition hover:text-stone-900"
        >
          Continue shopping
        </Link>
      </div>

      <div className="rounded-[28px] border border-stone-200 bg-white p-4 shadow-sm sm:p-6">
        {items.map((item) => (
          <CartItemRow key={item.id} item={item} />
        ))}
      </div>

      <div className="rounded-[28px] border border-stone-200 bg-white p-6 shadow-sm sm:p-8">
        <div className="flex flex-col gap-4">
          <div className="flex items-center justify-between border-t border-stone-200 pt-4 text-sm">
            <span className="text-stone-500">Subtotal</span>
            <span className="font-semibold text-stone-900">{formatCurrency(subtotal)}</span>
          </div>
          <div className="flex items-center justify-between border-t border-stone-200 pt-4 text-sm">
            <span className="text-stone-500">Total items</span>
            <span className="font-semibold text-stone-900">{totalItems}</span>
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <button
            type="button"
            onClick={() => setClearConfirmOpen(true)}
            className="rounded-full border border-stone-300 px-6 py-3 text-sm font-medium text-stone-700 transition hover:border-stone-900"
          >
            Clear cart
          </button>
          <Link
            to="/checkout"
            className="rounded-full bg-stone-900 px-6 py-3 text-center text-sm font-medium text-white transition hover:bg-stone-700"
          >
            Proceed to checkout
          </Link>
        </div>
      </div>
      <ConfirmationModal
        open={clearConfirmOpen}
        title="Clear Cart"
        description="Are you sure you want to remove all items from your cart?"
        confirmLabel="Clear Cart"
        cancelLabel="Cancel"
        onClose={() => setClearConfirmOpen(false)}
        onConfirm={() => {
          clearCart()
          setClearConfirmOpen(false)
        }}
      />
    </div>
  )
}

export default CartPage