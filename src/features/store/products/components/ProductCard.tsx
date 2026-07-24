import { Link } from 'react-router-dom'
import type { Product } from '../types'

const currencyFormatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
})

function formatPrice(value?: number | null) {
  if (typeof value !== 'number') {
    return '—'
  }

  return currencyFormatter.format(value)
}

export function ProductCard({ product }: { product: Product }) {
  const image = product.images?.[0] ?? '/product-placeholder.svg'
  const hasDiscount = Boolean(product.discountPrice && product.discountPrice < product.price)
  const isOutOfStock = product.stock <= 0

  return (
    <article className="group overflow-hidden rounded-[24px] border border-stone-200 bg-white shadow-[0_20px_60px_-20px_rgba(15,23,42,0.18)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_30px_80px_-20px_rgba(15,23,42,0.28)]">
      <div className="relative aspect-[4/5] overflow-hidden bg-stone-100">
        <img src={image} alt={product.title} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
        <div className="absolute left-3 top-3 flex gap-2">
          {product.isFeatured ? (
            <span className="rounded-full bg-amber-100 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-amber-700">
              Featured
            </span>
          ) : null}
          {hasDiscount ? (
            <span className="rounded-full bg-rose-100 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-rose-700">
              Sale
            </span>
          ) : null}
        </div>
        {isOutOfStock ? (
          <div className="absolute bottom-3 left-3 rounded-full bg-stone-900/80 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-white">
            Out of stock
          </div>
        ) : null}
      </div>

      <div className="flex flex-col gap-3 p-5">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-stone-500">
            {product.category?.name ?? 'Collection'}
          </span>
          <span className="text-sm text-stone-500">{product.stock} in stock</span>
        </div>

        <h3 className="text-lg font-semibold text-stone-900">{product.title}</h3>

        <div className="flex items-center gap-2">
          <span className="text-base font-semibold text-stone-900">{formatPrice(product.discountPrice ?? product.price)}</span>
          {hasDiscount ? (
            <span className="text-sm text-stone-400 line-through">{formatPrice(product.price)}</span>
          ) : null}
        </div>

        <Link
          to={`/products/${product.id}`}
          className="mt-2 inline-flex items-center justify-center rounded-full bg-stone-900 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-stone-700"
        >
          View details
        </Link>
      </div>
    </article>
  )
}
