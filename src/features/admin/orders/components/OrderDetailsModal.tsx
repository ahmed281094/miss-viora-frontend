import React from 'react'
import { useOrder } from '../hooks'
import { LoadingState } from '../../../../shared/components/LoadingState'
import { ErrorState } from '../../../../shared/components/ErrorState'

type Props = {
  orderId?: string | null
  open: boolean
  onClose: () => void
}

export const OrderDetailsModal: React.FC<Props> = ({
  orderId,
  open,
  onClose,
}) => {
  const { data: envelope, isLoading, isError } = useOrder(orderId ?? undefined)
  const order = envelope?.data

  if (!open) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/40">
      <div className="w-full max-w-2xl max-h-[calc(100vh-2rem)] overflow-y-auto rounded-lg bg-white p-6 shadow-lg">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold">Order Details</h2>

          <button onClick={onClose} className="text-gray-500">
            Close
          </button>
        </div>

        {isLoading && <LoadingState text="Loading order…" />}

        {isError && (
          <ErrorState message="Failed to load order." />
        )}

        {order && (
          <div className="space-y-4">
            <div>
              <h4 className="font-semibold">
                Customer Information
              </h4>

              <p>
                {order.customerName} — {order.phone}
              </p>
            </div>

            <div>
              <h4 className="font-semibold">
                Shipping Address
              </h4>

              <p>{order.city}</p>

              <p>{order.address}</p>
            </div>

            {order.notes && (
              <div>
                <h4 className="font-semibold">
                  Notes
                </h4>

                <p>{order.notes}</p>
              </div>
            )}

            <div>
              <h4 className="font-semibold">
                Order Items
              </h4>

              <div className="mt-2 space-y-2">
                {order.orderItems.map((item) => (
                  <div
                    key={item.id}
                    className="flex justify-between items-center border rounded p-2"
                  >
                    <div>
                      <div className="font-medium">
                        {item.product.title}
                      </div>

                      <div className="text-sm text-gray-500">
                        Size: {item.selectedSize ?? '—'} • Color:{' '}
                        {item.selectedColor ?? '—'}
                      </div>
                    </div>

                    <div className="text-sm">
                      <div>Qty: {item.quantity}</div>

                      <div>
                        Price: $
                        {Number(item.priceAtPurchase).toFixed(2)}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="text-right font-semibold">
              Order Total: $
              {Number(order.total).toFixed(2)}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default OrderDetailsModal
