export function ProductsGridSkeleton() {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {Array.from({ length: 8 }).map((_, index) => (
        <div key={index} className="animate-pulse rounded-3xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="h-48 w-full rounded-2xl bg-slate-200" />
          <div className="mt-4 space-y-3">
            <div className="h-4 w-3/4 rounded-full bg-slate-200" />
            <div className="h-4 w-1/2 rounded-full bg-slate-200" />
            <div className="h-6 w-1/4 rounded-full bg-slate-200" />
            <div className="h-10 w-full rounded-full bg-slate-200" />
          </div>
        </div>
      ))}
    </div>
  )
}

export function ProductDetailsSkeleton() {
  return (
    <div className="animate-pulse">
      <div className="grid gap-8 lg:grid-cols-[1fr_1fr]">
        <div className="h-96 w-full rounded-3xl bg-slate-200" />
        <div className="space-y-4">
          <div className="h-8 w-3/4 rounded-full bg-slate-200" />
          <div className="h-6 w-1/4 rounded-full bg-slate-200" />
          <div className="h-4 w-full rounded-full bg-slate-200" />
          <div className="h-4 w-full rounded-full bg-slate-200" />
          <div className="h-4 w-2/3 rounded-full bg-slate-200" />
          <div className="mt-6 flex gap-2">
            <div className="h-10 w-10 rounded-full bg-slate-200" />
            <div className="h-10 w-10 rounded-full bg-slate-200" />
          </div>
          <div className="h-12 w-full rounded-full bg-slate-200" />
        </div>
      </div>
    </div>
  )
}

export function CategoriesSkeleton() {
  return (
    <div className="animate-pulse space-y-3">
      {Array.from({ length: 5 }).map((_, index) => (
        <div key={index} className="h-14 rounded-3xl bg-slate-100" />
      ))}
    </div>
  )
}

export function OrdersSkeleton() {
  return (
    <div className="animate-pulse space-y-3">
      {Array.from({ length: 5 }).map((_, index) => (
        <div key={index} className="h-12 rounded-2xl bg-slate-100" />
      ))}
    </div>
  )
}

export function DashboardCardsSkeleton() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {Array.from({ length: 6 }).map((_, index) => (
        <div key={index} className="animate-pulse rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between gap-4">
            <div className="space-y-3">
              <div className="h-4 w-24 rounded-full bg-slate-200" />
              <div className="h-8 w-16 rounded-full bg-slate-200" />
            </div>
            <div className="h-14 w-14 rounded-3xl bg-slate-200" />
          </div>
        </div>
      ))}
    </div>
  )
}
