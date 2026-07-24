import { useMemo, useState } from 'react'
import { useParams } from 'react-router-dom'
import { useProduct, useProducts } from '../products/hooks'
import { useCart } from '../../../store/cart'
import type { Product } from '../products/types'
import type { AddToCartPayload } from '../cart/types'
import { RelatedProducts } from './components/RelatedProducts'
import { Seo } from '../../../components/Seo'
import { LoadingState } from '../../../shared/components/LoadingState'
import { ErrorState } from '../../../shared/components/ErrorState'

const currencyFormatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
})

function ProductDetailsContent({
  product,
  relatedProducts,
  addItem,
}: {
  product: Product
  relatedProducts: Product[]
  addItem: (payload: AddToCartPayload) => void
}) {
  const [quantity, setQuantity] = useState(1)
  const [selectedSize, setSelectedSize] = useState(() => product.sizes?.[0] ?? '')
  const [selectedColor, setSelectedColor] = useState(() => product.colors?.[0] ?? '')

  const gallery = product.images?.length ? product.images : ['/product-placeholder.svg']
  const price = product.discountPrice ?? product.price
  const hasDiscount = Boolean(product.discountPrice && product.discountPrice < product.price)

  return (
    <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 py-8 sm:px-6 lg:px-8">
      <Seo title={product.title} description={product.description ?? undefined} type="article" image={product.images?.[0] ?? undefined} />
      <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
        <div className="rounded-[28px] border border-stone-200 bg-white p-4 shadow-sm sm:p-5">
          <div className="overflow-hidden rounded-[24px] bg-stone-100">
            <img src={gallery[0]} alt={product.title} className="aspect-[4/5] w-full object-cover" />
          </div>
          {gallery.length > 1 ? (
            <div className="mt-4 grid grid-cols-4 gap-3">
              {gallery.map((image, index) => (
                <div key={`${image}-${index}`} className="overflow-hidden rounded-2xl border border-stone-200 bg-stone-100">
                  <img src={image} alt={`${product.title} ${index + 1}`} className="aspect-square w-full object-cover" />
                </div>
              ))}
            </div>
          ) : null}
        </div>

        <div className="flex flex-col gap-6 rounded-[28px] border border-stone-200 bg-white p-6 shadow-sm sm:p-8">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-stone-500">{product.category?.name ?? 'Collection'}</p>
            <h1 className="mt-3 text-3xl font-semibold text-stone-900 sm:text-4xl">{product.title}</h1>
            <p className="mt-4 text-base leading-7 text-stone-600">{product.description}</p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <span className="text-2xl font-semibold text-stone-900">{currencyFormatter.format(price)}</span>
            {hasDiscount ? <span className="text-base text-stone-400 line-through">{currencyFormatter.format(product.price)}</span> : null}
            {product.isFeatured ? <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.22em] text-amber-700">Featured</span> : null}
          </div>

          <div className="rounded-[22px] border border-stone-200 bg-stone-50 p-4 text-sm text-stone-700">
            <div className="flex flex-wrap gap-4">
              <div><span className="font-semibold text-stone-900">Sizes:</span> {product.sizes?.length ? product.sizes.join(', ') : 'Not specified'}</div>
              <div><span className="font-semibold text-stone-900">Colors:</span> {product.colors?.length ? product.colors.join(', ') : 'Not specified'}</div>
            </div>
            <div className="mt-3 flex flex-wrap gap-4">
              <div><span className="font-semibold text-stone-900">Stock:</span> {product.stock}</div>
              <div><span className="font-semibold text-stone-900">Active:</span> {product.isActive ? 'Yes' : 'No'}</div>
            </div>
          </div>

          {product.sizes?.length ? (
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-sm font-semibold text-stone-700">Size</span>
              {product.sizes.map((size) => (
                <button
                  key={size}
                  type="button"
                  onClick={() => setSelectedSize(size)}
                  className={`rounded-full border px-4 py-2 text-sm font-medium transition ${selectedSize === size
                      ? 'border-stone-900 bg-stone-900 text-white'
                      : 'border-stone-300 text-stone-700 hover:border-stone-900'
                    }`}
                >
                  {size}
                </button>
              ))}
            </div>
          ) : null}

          {product.colors?.length ? (
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-sm font-semibold text-stone-700">Color</span>
              {product.colors.map((color) => (
                <button
                  key={color}
                  type="button"
                  onClick={() => setSelectedColor(color)}
                  className={`rounded-full border px-4 py-2 text-sm font-medium transition ${selectedColor === color
                      ? 'border-stone-900 bg-stone-900 text-white'
                      : 'border-stone-300 text-stone-700 hover:border-stone-900'
                    }`}
                >
                  {color}
                </button>
              ))}
            </div>
          ) : null}

          <div className="flex flex-wrap items-center gap-4">
            <label htmlFor="quantity" className="text-sm font-semibold text-stone-700">Quantity</label>
            <select
              id="quantity"
              value={quantity}
              onChange={(event) => setQuantity(Number(event.target.value))}
              className="rounded-full border border-stone-300 px-4 py-2.5 text-sm outline-none"
            >
              {Array.from({ length: Math.max(1, Math.min(Number(product.stock), 10)) }, (_, index) => (
                <option key={index + 1} value={index + 1}>{index + 1}</option>
              ))}
            </select>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => addItem({ product, quantity, selectedSize, selectedColor })}
              disabled={product.stock <= 0}
              className="rounded-full border border-stone-300 px-5 py-3 text-sm font-medium text-stone-900 transition hover:border-stone-900 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Add to Cart
            </button>
            <button type="button" className="rounded-full bg-stone-900 px-5 py-3 text-sm font-medium text-white transition hover:bg-stone-700">Buy Now</button>
          </div>
        </div>
      </div>

      <RelatedProducts products={relatedProducts} />
    </div>
  )
}

function ProductDetailsPage() {
  const { id } = useParams<{ id: string }>()
  const { data, isLoading, isError, error } = useProduct(id)
  const { data: relatedData } = useProducts({ page: 1, limit: 6 })
  const { addItem } = useCart()

  const product = data?.data

  const relatedProducts = useMemo(() => (relatedData?.data.products ?? []).filter((item) => item.id !== product?.id), [product?.id, relatedData?.data.products])

  if (isLoading) {
    return <LoadingState text="Loading product..." />
  }

  if (isError || !product) {
    return (
      <ErrorState
        title="Failed to load product"
        message={
          error instanceof Error
            ? error.message
            : 'Something went wrong while loading this product.'
        }
      />
    )
  }

  return (
    <ProductDetailsContent
      key={product.id}
      product={product}
      relatedProducts={relatedProducts}
      addItem={addItem}
    />
  )
}

export default ProductDetailsPage


