import { CheckCircle2, Clock, DollarSign, Layers, Package, ShoppingBag } from 'lucide-react'
import { useDashboardStatistics, useRecentOrders } from './hooks'
import { ErrorState } from '../../../shared/components/ErrorState'
import { EmptyState } from '../../../shared/components/EmptyState'

const statusStyles: Record<string, string> = {
  pending: 'bg-amber-100 text-amber-800',
  delivered: 'bg-emerald-100 text-emerald-800',
  cancelled: 'bg-rose-100 text-rose-800',
}

function formatCurrency(value: number) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(value)
}

function formatDate(value: string) {
  return new Date(value).toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

function getStatusClass(status: string) {
  return statusStyles[status.toLowerCase()] ?? 'bg-slate-100 text-slate-800'
}

 function DashboardPage() {
  const statisticsQuery = useDashboardStatistics()
  const ordersQuery = useRecentOrders()

  const statistics = statisticsQuery.data
  const orders = ordersQuery.data
  const isLoading = statisticsQuery.isLoading || ordersQuery.isLoading
  const hasOrders = Array.isArray(orders) && orders.length > 0

  const cards = [
    {
      label: 'Total Products',
      value: statistics?.totalProducts ?? 0,
      icon: Package,
      iconClass: 'bg-slate-100 text-slate-900',
    },
    {
      label: 'Total Categories',
      value: statistics?.totalCategories ?? 0,
      icon: Layers,
      iconClass: 'bg-slate-100 text-slate-900',
    },
    {
      label: 'Total Orders',
      value: statistics?.totalOrders ?? 0,
      icon: ShoppingBag,
      iconClass: 'bg-slate-100 text-slate-900',
    },
    {
      label: 'Pending Orders',
      value: statistics?.pendingOrders ?? 0,
      icon: Clock,
      iconClass: 'bg-amber-100 text-amber-900',
    },
    {
      label: 'Delivered Orders',
      value: statistics?.deliveredOrders ?? 0,
      icon: CheckCircle2,
      iconClass: 'bg-emerald-100 text-emerald-900',
    },
    {
      label: 'Revenue',
      value: statistics?.totalRevenue ?? 0,
      icon: DollarSign,
      iconClass: 'bg-emerald-100 text-emerald-900',
      isCurrency: true,
    },
  ]

  if (isLoading) {
    return (
      <div className="px-4 py-6 sm:px-6 lg:px-8">
        <div className="space-y-6">
          <div className="animate-pulse rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="h-5 w-40 rounded-full bg-slate-200" />
            <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {Array.from({ length: 6 }).map((_, index) => (
                <div key={index} className="space-y-4 rounded-3xl border border-slate-200 bg-slate-100 p-6">
                  <div className="h-10 w-10 rounded-2xl bg-slate-200" />
                  <div className="h-6 w-24 rounded-full bg-slate-200" />
                  <div className="h-8 w-32 rounded-full bg-slate-200" />
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="h-6 w-48 rounded-full bg-slate-200" />
            <div className="mt-6 space-y-4">
              {Array.from({ length: 4 }).map((_, index) => (
                <div key={index} className="h-12 rounded-2xl bg-slate-200" />
              ))}
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="px-4 py-6 sm:px-6 lg:px-8">
      <div className="mb-8 flex flex-col gap-4 rounded-3xl bg-slate-950 px-6 py-8 text-white shadow-lg sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.24em] text-slate-400">Admin Dashboard</p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-white">Store insights</h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-300">
            Overview of sales, inventory, and recent orders from the backend.
          </p>
        </div>
        <div className="rounded-3xl bg-slate-900 px-4 py-3 text-sm font-medium text-slate-100 shadow-inner shadow-slate-950">
          {statisticsQuery.isFetching || ordersQuery.isFetching ? 'Refreshing data…' : 'Live data'}
        </div>
      </div>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {cards.map((card) => {
          const Icon = card.icon
          return (
            <div key={card.label} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-500">{card.label}</p>
                  <p className="mt-4 text-3xl font-semibold text-slate-900">
                    {card.isCurrency ? formatCurrency(card.value) : card.value.toLocaleString()}
                  </p>
                </div>
                <div className={`flex h-14 w-14 items-center justify-center rounded-3xl ${card.iconClass}`}>
                  <Icon className="h-6 w-6" />
                </div>
              </div>
            </div>
          )
        })}
      </section>

      <section className="mt-8">
        <div className="flex flex-col gap-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-xl font-semibold text-slate-900">Recent orders</h2>
              <p className="mt-1 text-sm text-slate-600">Latest order activity from the dashboard API.</p>
            </div>
            <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm text-slate-700">
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
              Updated automatically
            </div>
          </div>

   {ordersQuery.isError ? (
  <ErrorState
    title="Unable to load recent orders"
    message={
      ordersQuery.error instanceof Error
        ? ordersQuery.error.message
        : 'Something went wrong.'
    }
  />
) : !hasOrders ? (
  <EmptyState
    title="No recent orders"
    description="Orders will appear here once customers start placing them."
  />
) : (
            <div className="overflow-hidden rounded-3xl border border-slate-200">
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
                  <thead className="bg-slate-50 text-slate-700">
                    <tr>
                      <th className="whitespace-nowrap px-4 py-4 font-semibold">Order ID</th>
                      <th className="px-4 py-4 font-semibold">Customer</th>
                      <th className="px-4 py-4 font-semibold">Phone</th>
                      <th className="px-4 py-4 font-semibold">City</th>
                      <th className="px-4 py-4 font-semibold">Total</th>
                      <th className="px-4 py-4 font-semibold">Status</th>
                      <th className="px-4 py-4 font-semibold">Created Date</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 bg-white text-slate-700">
                    {orders.map((order) => (
                      <tr key={order.id} className="hover:bg-slate-50">
                        <td className="whitespace-nowrap px-4 py-4 font-medium text-slate-900">{order.id}</td>
                        <td className="px-4 py-4">{order.customerName}</td>
                        <td className="px-4 py-4">{order.phone}</td>
                        <td className="px-4 py-4">{order.city}</td>
                        <td className="px-4 py-4 font-semibold text-slate-900">{formatCurrency(order.total)}</td>
                        <td className="px-4 py-4">
                          <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${getStatusClass(order.status)}`}>
                            {order.status}
                          </span>
                        </td>
                        <td className="px-4 py-4 text-slate-500">{formatDate(order.createdAt)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}

export default DashboardPage