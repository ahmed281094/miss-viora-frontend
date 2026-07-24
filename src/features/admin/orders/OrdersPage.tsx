import React, { lazy, Suspense, useState } from 'react'
import { useOrders } from './hooks'
import type { Order } from './types'
import { PageLoader } from '../../../components/PageLoader'
import { LoadingState } from '../../../shared/components/LoadingState'
import { ErrorState } from '../../../shared/components/ErrorState'
import { EmptyState } from '../../../shared/components/EmptyState'

// Lazy-load heavy modals so their code is only fetched when needed
const OrderDetailsModal = lazy(() => import('./components/OrderDetailsModal'))
const UpdateStatusModal = lazy(() => import('./components/UpdateStatusModal'))

export const OrdersPage: React.FC = () => {
  const [selectedOrder, setSelectedOrder] = useState<string | null>(null)
  const [detailsOpen, setDetailsOpen] = useState(false)
  const [statusOpen, setStatusOpen] = useState(false)

  const { data, isLoading, isError } = useOrders()

  const orders = data?.data ?? []

  const openDetails = (id: string) => {
    setSelectedOrder(id)
    setDetailsOpen(true)
  }

  const openStatus = (id: string) => {
    setSelectedOrder(id)
    setStatusOpen(true)
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">
        Orders
      </h1>

      {isLoading ? (
        <LoadingState text="Loading orders…" />
      ) : isError ? (
        <ErrorState message="Failed to load orders." />
      ) : orders.length === 0 ? (
        <EmptyState
          title="No orders found"
          description="There are no orders to display at the moment."
        />
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full table-auto border-collapse">
            <thead>
              <tr className="text-left">
                <th className="p-1 text-xs uppercase sm:p-2 sm:text-xs">Order ID</th>
                <th className="p-1 text-xs uppercase sm:p-2 sm:text-xs">Customer</th>
                <th className="p-1 text-xs uppercase sm:p-2 sm:text-xs">Phone</th>
                <th className="p-1 text-xs uppercase sm:p-2 sm:text-xs">City</th>
                <th className="p-1 text-xs uppercase sm:p-2 sm:text-xs">Items</th>
                <th className="p-1 text-xs uppercase sm:p-2 sm:text-xs">Total</th>
                <th className="p-1 text-xs uppercase sm:p-2 sm:text-xs">Status</th>
                <th className="p-1 text-xs uppercase sm:p-2 sm:text-xs">Created</th>
                <th className="p-1 text-xs uppercase sm:p-2 sm:text-xs">Actions</th>
              </tr>
            </thead>

            <tbody>
              {orders.map((o: Order) => (
                <tr key={o.id} className="border-t">
                  <td className="p-1 sm:p-2">
                    <span className="block max-w-[120px] truncate" title={o.id}>{o.id}</span>
                  </td>

                  <td className="p-1 sm:p-2">
                    <span className="block max-w-[120px] truncate" title={o.customerName}>{o.customerName}</span>
                  </td>

                  <td className="p-1 sm:p-2">
                    <span className="block max-w-[100px] truncate" title={o.phone}>{o.phone}</span>
                  </td>

                  <td className="p-1 sm:p-2">
                    <span className="block max-w-[100px] truncate">{o.city}</span>
                  </td>

                  <td className="p-1 sm:p-2">
                    {o.orderItems.length}
                  </td>

                  <td className="p-1 sm:p-2">
                    ${Number(o.total).toFixed(2)}
                  </td>

                  <td className="p-1 sm:p-2">
                    <span
                      className={`px-2 py-1 rounded text-xs ${statusColor(
                        o.status,
                      )}`}
                    >
                      {o.status}
                    </span>
                  </td>

                  <td className="p-1 sm:p-2">
                    <span className="block max-w-[120px] truncate" title={new Date(o.createdAt).toLocaleString()}>
                      {new Date(o.createdAt).toLocaleString()}
                    </span>
                  </td>

                  <td className="p-1 sm:p-2">
                    <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-2">
                      <button
                        className="text-xs text-blue-600"
                        onClick={() => openDetails(o.id)}
                      >
                        Details
                      </button>

                      <button
                        className="text-xs text-green-600"
                        onClick={() => openStatus(o.id)}
                      >
                        Update
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <Suspense fallback={<PageLoader />}>
        <OrderDetailsModal
          orderId={selectedOrder}
          open={detailsOpen}
          onClose={() => setDetailsOpen(false)}
        />

        <UpdateStatusModal
          orderId={selectedOrder}
          open={statusOpen}
          onClose={() => setStatusOpen(false)}
        />
      </Suspense>
    </div>
  )
}

export default OrdersPage

function statusColor(status: string) {
  switch (status) {
    case 'PENDING':
      return 'bg-yellow-100 text-yellow-800'

    case 'CONFIRMED':
      return 'bg-blue-100 text-blue-800'

    case 'SHIPPED':
      return 'bg-indigo-100 text-indigo-800'

    case 'DELIVERED':
      return 'bg-green-100 text-green-800'

    case 'CANCELLED':
      return 'bg-red-100 text-red-800'

    default:
      return 'bg-gray-100 text-gray-800'
  }
}
