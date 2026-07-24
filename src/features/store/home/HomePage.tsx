import { Link } from 'react-router-dom'
import { useProducts } from '../products/hooks'
import { useCategories } from './hooks'
import { ProductGrid } from '../products/components/ProductGrid'
import { LoadingProducts } from '../products/components/LoadingProducts'
import { EmptyProducts } from '../products/components/EmptyProducts'
import { Seo } from '../../../components/Seo'

 function HomePage() {
  const { data: productsData, isLoading } = useProducts({ page: 1, limit: 6, featured: true })
  const { data: categoriesData } = useCategories()

  const featuredProducts = productsData?.data.products ?? []
  const categories = categoriesData?.data ?? []

  return (
    <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 py-6 sm:px-6 lg:px-8">
      <Seo title="Home" />
      <header className="overflow-hidden rounded-[32px] bg-stone-100 p-6 shadow-sm sm:p-8 lg:p-10">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-stone-500">Spring / Summer 2026</p>
            <h1 className="mt-3 text-4xl font-semibold leading-tight text-stone-900 sm:text-5xl">Elevated wardrobe essentials for modern living.</h1>
            <p className="mt-4 max-w-xl text-lg text-stone-600">Discover premium textures, timeless silhouettes and polished pieces designed for effortless confidence.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link to="/products" className="rounded-full bg-stone-900 px-5 py-3 text-sm font-medium text-white transition hover:bg-stone-700">Shop collection</Link>
              <Link to="/products" className="rounded-full border border-stone-300 px-5 py-3 text-sm font-medium text-stone-700 transition hover:border-stone-900">Explore featured</Link>
            </div>
          </div>
          <div className="rounded-[28px] border border-stone-200 bg-white p-4 shadow-[0_25px_80px_-30px_rgba(15,23,42,0.35)]">
            <div className="aspect-[4/5] rounded-[22px] bg-[radial-gradient(circle_at_top_left,_rgba(255,255,255,0.95),_rgba(245,245,244,0.95))] p-6">
              <div className="h-full rounded-[20px] border border-stone-200 bg-stone-900/90 p-6 text-white">
                <p className="text-sm uppercase tracking-[0.28em] text-stone-300">New arrival</p>
                <h2 className="mt-4 text-3xl font-semibold">Soft tailoring, perfected.</h2>
                <p className="mt-3 text-sm leading-6 text-stone-300">Layering separates, sculpted outerwear and clean lines for holiday dressing and beyond.</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <section className="rounded-[28px] border border-stone-200 bg-white p-6 shadow-sm sm:p-8">
        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-stone-500">Featured products</p>
            <h2 className="mt-2 text-2xl font-semibold text-stone-900">Signature pieces worth adding to your rotation.</h2>
          </div>
          <Link to="/products" className="text-sm font-medium text-stone-700 transition hover:text-stone-900">View all</Link>
        </div>
        {isLoading ? <LoadingProducts /> : featuredProducts.length > 0 ? <ProductGrid products={featuredProducts} /> : <EmptyProducts />}
      </section>

      <section className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
        <div className="rounded-[28px] border border-stone-200 bg-stone-900 p-8 text-white shadow-sm">
          <p className="text-sm font-semibold uppercase tracking-[0.28em] text-stone-400">New collection</p>
          <h2 className="mt-3 text-3xl font-semibold">Everyday luxury with a relaxed attitude.</h2>
          <p className="mt-4 text-base leading-7 text-stone-300">Refined essentials designed to feel polished from morning errands to evening dinners.</p>
          <Link to="/products" className="mt-6 inline-flex rounded-full bg-white px-5 py-3 text-sm font-medium text-stone-900 transition hover:bg-stone-100">Shop now</Link>
        </div>
        <div className="rounded-[28px] border border-stone-200 bg-white p-8 shadow-sm">
          <p className="text-sm font-semibold uppercase tracking-[0.28em] text-stone-500">Categories</p>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {categories.slice(0, 6).map((category) => (
              <div key={category.id} className="rounded-2xl border border-stone-200 bg-stone-50 p-4">
                <p className="font-semibold text-stone-900">{category.name}</p>
                <p className="mt-1 text-sm text-stone-500">Curated essentials</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="grid gap-5 rounded-[28px] border border-stone-200 bg-white p-6 shadow-sm md:grid-cols-3 md:p-8">
        {[
          ['Premium quality', 'Elevated materials and careful finishing in every piece.'],
          ['Thoughtful fit', 'Designed for comfort, movement and all-day confidence.'],
          ['Fast delivery', 'Reliable shipping and customer support from checkout to arrival.'],
        ].map(([title, description]) => (
          <div key={title} className="rounded-[20px] bg-stone-50 p-5">
            <h3 className="text-lg font-semibold text-stone-900">{title}</h3>
            <p className="mt-2 text-sm leading-6 text-stone-600">{description}</p>
          </div>
        ))}
      </section>

      <section className="rounded-[28px] border border-stone-200 bg-stone-900 p-8 text-white shadow-sm">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-stone-400">Stay in the loop</p>
            <h2 className="mt-2 text-2xl font-semibold">Join our newsletter for first access to new drops.</h2>
          </div>
          <div className="flex flex-col gap-2 sm:flex-row">
            <input className="rounded-full border border-white/20 bg-white/10 px-4 py-3 text-sm outline-none placeholder:text-stone-400" placeholder="Email address" />
            <button className="rounded-full bg-white px-5 py-3 text-sm font-medium text-stone-900">Subscribe</button>
          </div>
        </div>
      </section>
    </div>
  )
}

export default HomePage