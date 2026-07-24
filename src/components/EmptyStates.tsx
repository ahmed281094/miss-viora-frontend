import { Link } from 'react-router-dom'
import { Package, Layers, ClipboardList, Search } from 'lucide-react'

type EmptyStateProps = {
  icon: React.ReactNode
  title: string
  description: string
  actionLabel?: string
  actionHref?: string
}

function EmptyState({ icon, title, description, actionLabel, actionHref }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center gap-6 rounded-3xl border border-slate-200 bg-white p-10 text-center shadow-sm">
      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-slate-100 text-slate-400">
        {icon}
      </div>
      <div>
        <h3 className="text-lg font-semibold text-slate-900">{title}</h3>
        <p className="mt-2 text-sm text-slate-500">{description}</p>
      </div>
      {actionLabel && actionHref ? (
        <Link
          to={actionHref}
          className="inline-flex items-center justify-center rounded-full bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-700"
        >
          {actionLabel}
        </Link>
      ) : null}
    </div>
  )
}

export function ProductsEmpty() {
  return (
    <EmptyState
      icon={<Package className="h-8 w-8" />}
      title="No products found"
      description="No products match your current search or filter criteria."
      actionLabel="Clear filters"
      actionHref="/products"
    />
  )
}

export function CategoriesEmpty() {
  return (
    <EmptyState
      icon={<Layers className="h-8 w-8" />}
      title="No categories found"
      description="No categories match your current search criteria."
      actionLabel="Clear filters"
      actionHref="/admin/categories"
    />
  )
}

export function OrdersEmpty() {
  return (
    <EmptyState
      icon={<ClipboardList className="h-8 w-8" />}
      title="No orders found"
      description="No orders match your current search criteria."
      actionLabel="Clear filters"
      actionHref="/admin/orders"
    />
  )
}

export function SearchEmpty() {
  return (
    <EmptyState
      icon={<Search className="h-8 w-8" />}
      title="No results found"
      description="No items match your search. Try different keywords."
    />
  )
}
