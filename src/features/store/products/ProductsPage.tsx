import { useState } from 'react'
import { useProducts } from './hooks'
import { ProductGrid } from './components/ProductGrid'
import { LoadingProducts } from './components/LoadingProducts'
import { EmptyProducts } from './components/EmptyProducts'
import { useCategories } from '../home/hooks'
import { Seo } from '../../../components/Seo'

type ProductListProps = {
  search: string
  category: string
  featured: string
}

function ProductListSection({ search, category, featured }: ProductListProps) {
  const [page, setPage] = useState(1)

  const { data, isLoading, isError, error } = useProducts({
    page,
    limit: 9,
    search: search || undefined,
    category: category || undefined,
    featured: featured === 'featured' ? true : featured === 'regular' ? false : undefined,
  })

  const products = data?.data.products ?? []
  const pagination = data?.data.pagination

  return (
    <>
      {isLoading ? (
        <LoadingProducts />
      ) : isError ? (
        <div className="rounded-[24px] border border-rose-200 bg-rose-50 p-6 text-rose-700">
          {error instanceof Error ? error.message : 'Failed to load products'}
        </div>
      ) : products.length === 0 ? (
        <EmptyProducts />
      ) : (
        <>
          <div className="flex items-center justify-between text-sm text-stone-500">
            <p>Showing {products.length} of {pagination?.total ?? 0} products</p>
            <p>Fresh arrivals and timeless classics</p>
          </div>
          <ProductGrid products={products} />
          {pagination && pagination.pages > 1 ? (
            <div className="flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => setPage((current) => Math.max(1, current - 1))}
                disabled={page === 1}
                className="rounded-full border border-stone-300 px-4 py-2 text-sm font-medium text-stone-700 disabled:cursor-not-allowed disabled:opacity-50"
              >
                Previous
              </button>
              <span className="text-sm font-medium text-stone-700">{page}</span>
              <button
                type="button"
                onClick={() => setPage((current) => current + 1)}
                disabled={page >= pagination.pages}
                className="rounded-full border border-stone-300 px-4 py-2 text-sm font-medium text-stone-700 disabled:cursor-not-allowed disabled:opacity-50"
              >
                Next
              </button>
            </div>
          ) : null}
        </>
      )}
    </>
  )
}

function ProductsPage() {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('')
  const [featured, setFeatured] = useState('all')

  const { data: categoriesData } = useCategories()
  const { data: productsData } = useProducts({
    page: 1,
    limit: 9,
    search: search || undefined,
    category: category || undefined,
    featured: featured === 'featured' ? true : featured === 'regular' ? false : undefined,
  })

  const pagination = productsData?.data.pagination
  const categories = categoriesData?.data ?? []

  return (
    <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 py-8 sm:px-6 lg:px-8">
      <Seo title="Products" description="Shop the full Miss Viora collection. Curated essentials and statement looks, crafted to move effortlessly from day to night." />
      <section className="overflow-hidden rounded-[32px] border border-stone-200 bg-gradient-to-br from-stone-900 via-stone-800 to-stone-700 p-8 text-white shadow-[0_30px_80px_-20px_rgba(15,23,42,0.35)] sm:p-10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.28em] text-stone-300">Curated essentials</p>
            <h1 className="text-3xl font-semibold sm:text-4xl lg:text-5xl">Discover refined pieces for every season.</h1>
            <p className="mt-4 text-base text-stone-300 sm:text-lg">Thoughtfully designed staples and statement looks, crafted to move effortlessly from day to night.</p>
          </div>
          <div className="rounded-2xl border border-white/20 bg-white/10 px-4 py-3 backdrop-blur">
            <p className="text-sm text-stone-200">Browse the full collection</p>
            <p className="text-2xl font-semibold">{pagination?.total ?? 0} products</p>
          </div>
        </div>
      </section>

      <section className="rounded-[28px] border border-stone-200 bg-white p-4 shadow-sm sm:p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="flex flex-1 flex-col gap-3 sm:flex-row">
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search products"
              className="w-full rounded-full border border-stone-300 px-4 py-3 outline-none ring-0 focus:border-stone-900"
            />
            <select
              value={category}
              onChange={(event) => setCategory(event.target.value)}
              className="rounded-full border border-stone-300 px-4 py-3 outline-none focus:border-stone-900"
            >
              <option value="">All categories</option>
              {categories.map((item) => (
                <option key={item.id} value={item.slug}>
                  {item.name}
                </option>
              ))}
            </select>
            <select
              value={featured}
              onChange={(event) => setFeatured(event.target.value)}
              className="rounded-full border border-stone-300 px-4 py-3 outline-none focus:border-stone-900"
            >
              <option value="all">All products</option>
              <option value="featured">Featured</option>
              <option value="regular">Regular</option>
            </select>
          </div>
          <div className="text-sm text-stone-500">{pagination ? `Page ${pagination.page} of ${pagination.pages}` : null}</div>
        </div>
      </section>

      <ProductListSection
        key={`${search}-${category}-${featured}`}
        search={search}
        category={category}
        featured={featured}
      />
    </div>
  )
}

export default ProductsPage
