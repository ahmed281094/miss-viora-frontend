import { Link } from 'react-router-dom'
import type { Product } from '../../products/types'

export function RelatedProducts({ products }: { products: Product[] }) {
  if (!products.length) {
    return null
  }

  return (
    <section className="mt-6">
      <div className="mb-4 flex items-end justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.28em] text-stone-500">Related pieces</p>
          <h2 className="mt-2 text-2xl font-semibold text-stone-900">You may also like</h2>
        </div>
      </div>
      <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
        {products.slice(0, 3).map((product) => (
          <Link key={product.id} to={`/products/${product.id}`} className="overflow-hidden rounded-[24px] border border-stone-200 bg-white shadow-sm transition hover:-translate-y-1">
            <div className="aspect-[4/5] bg-stone-100">
              <img src={product.images?.[0] ?? '/product-placeholder.svg'} alt={product.title} className="h-full w-full object-cover" />
            </div>
            <div className="p-4">
              <p className="text-sm font-semibold text-stone-900">{product.title}</p>
              <p className="mt-1 text-sm text-stone-500">{product.category?.name ?? 'Collection'}</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}
