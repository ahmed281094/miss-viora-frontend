import { Link, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation } from '@tanstack/react-query'
import { useCart, useCartSubtotal } from '../../../store/cart'
import { createOrder } from './api'
import type { CreateOrderRequest } from './api'
import { checkoutSchema, type CheckoutFormValues } from './schema'
import { formatCurrency } from '../../../utils/format'
import { Seo } from '../../../components/Seo'

 function CheckoutPage() {
  const navigate = useNavigate()
  const { items, clearCart } = useCart()
  const subtotal = useCartSubtotal()

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CheckoutFormValues>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      customerName: '',
      phone: '',
      city: '',
      address: '',
      notes: '',
    },
  })

  const orderMutation = useMutation({
    mutationFn: (payload: CreateOrderRequest) => createOrder(payload),
    onSuccess: () => {
      clearCart()
      navigate('/order-success', { replace: true })
    },
  })

  const onSubmit = (values: CheckoutFormValues) => {
    const payload: CreateOrderRequest = {
      customerName: values.customerName,
      phone: values.phone,
      city: values.city,
      address: values.address,
      notes: values.notes ?? '',
      products: items.map((item) => ({
        productId: item.productId,
        quantity: item.quantity,
        selectedSize: item.selectedSize,
        selectedColor: item.selectedColor,
      })),
    }
    orderMutation.mutate(payload)
  }

  if (items.length === 0) {
    return (
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-8 px-4 py-16 sm:px-6 lg:px-8">
        <Seo title="Checkout" description="Complete your Miss Viora order. Enter your shipping details and place your order for fast delivery." />
        <h1 className="text-3xl font-semibold text-stone-900">Checkout</h1>
        <div className="rounded-[28px] border border-stone-200 bg-white p-10 text-center shadow-sm">
          <p className="text-stone-500">Your cart is empty. Add some products before checking out.</p>
          <Link
            to="/products"
            className="mt-4 inline-block rounded-full bg-stone-900 px-6 py-3 text-sm font-medium text-white hover:bg-stone-700"
          >
            Continue shopping
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 py-8 sm:px-6 lg:px-8">
      <Seo title="Checkout" description="Complete your Miss Viora order. Enter your shipping details and place your order for fast delivery." />
      <h1 className="text-3xl font-semibold text-stone-900">Checkout</h1>

      <div className="grid gap-8 lg:grid-cols-[1fr_1fr]">
        <div className="rounded-[28px] border border-stone-200 bg-white p-6 shadow-sm">
          <h2 className="text-xl font-semibold text-stone-900">Order Summary</h2>
          <div className="mt-4 space-y-3">
            {items.map((item) => (
              <div key={item.id} className="flex items-center gap-3">
                <img src={item.image} alt={item.title} className="h-12 w-12 rounded-[12px] object-cover" />
                <div className="flex-1">
                  <p className="text-sm font-medium text-stone-900">{item.title}</p>
                  <p className="text-xs text-stone-500">Qty: {item.quantity}</p>
                </div>
                <span className="text-sm font-medium text-stone-900">{formatCurrency(item.price * item.quantity)}</span>
              </div>
            ))}
          </div>
          <div className="mt-4 border-t border-stone-200 pt-4">
            <div className="flex justify-between text-sm">
              <span className="text-stone-500">Subtotal</span>
              <span className="font-semibold text-stone-900">{formatCurrency(subtotal)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-stone-500">Shipping</span>
              <span className="font-semibold text-stone-900">Calculated at delivery</span>
            </div>
            <div className="flex justify-between border-t border-stone-200 pt-2 text-lg font-semibold">
              <span className="text-stone-900">Total</span>
              <span className="text-stone-900">{formatCurrency(subtotal)}</span>
            </div>
          </div>
        </div>

        <div className="rounded-[28px] border border-stone-200 bg-white p-6 shadow-sm">
          <h2 className="text-xl font-semibold text-stone-900">Shipping Information</h2>
          <form className="mt-4 space-y-4" onSubmit={handleSubmit(onSubmit)}>
            <div>
              <label htmlFor="customerName" className="block text-sm font-medium text-stone-700">
                Customer Name
              </label>
              <input
                id="customerName"
                type="text"
                {...register('customerName')}
                className="mt-1 w-full rounded-full border border-stone-300 px-4 py-2.5 text-sm outline-none focus:border-stone-900"
              />
              {errors.customerName ? (
                <p className="mt-1 text-sm text-rose-600">{errors.customerName.message}</p>
              ) : null}
            </div>

            <div>
              <label htmlFor="phone" className="block text-sm font-medium text-stone-700">
                Phone
              </label>
              <input
                id="phone"
                type="tel"
                {...register('phone')}
                className="mt-1 w-full rounded-full border border-stone-300 px-4 py-2.5 text-sm outline-none focus:border-stone-900"
              />
              {errors.phone ? <p className="mt-1 text-sm text-rose-600">{errors.phone.message}</p> : null}
            </div>

            <div>
              <label htmlFor="city" className="block text-sm font-medium text-stone-700">
                City
              </label>
              <input
                id="city"
                type="text"
                {...register('city')}
                className="mt-1 w-full rounded-full border border-stone-300 px-4 py-2.5 text-sm outline-none focus:border-stone-900"
              />
              {errors.city ? <p className="mt-1 text-sm text-rose-600">{errors.city.message}</p> : null}
            </div>

            <div>
              <label htmlFor="address" className="block text-sm font-medium text-stone-700">
                Address
              </label>
              <textarea
                id="address"
                rows={3}
                {...register('address')}
                className="mt-1 w-full rounded-[20px] border border-stone-300 px-4 py-2.5 text-sm outline-none focus:border-stone-900"
              />
              {errors.address ? <p className="mt-1 text-sm text-rose-600">{errors.address.message}</p> : null}
            </div>

            <div>
              <label htmlFor="notes" className="block text-sm font-medium text-stone-700">
                Notes (optional)
              </label>
              <textarea
                id="notes"
                rows={3}
                {...register('notes')}
                className="mt-1 w-full rounded-[20px] border border-stone-300 px-4 py-2.5 text-sm outline-none focus:border-stone-900"
              />
            </div>

            {orderMutation.isError ? (
              <p className="text-sm text-rose-600">
                {orderMutation.error instanceof Error
                  ? orderMutation.error.message
                  : 'Failed to place order. Please try again.'}
              </p>
            ) : null}

            <button
              type="submit"
              disabled={orderMutation.isPending}
              className="w-full rounded-full bg-stone-900 px-6 py-3 text-sm font-medium text-white transition hover:bg-stone-700 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {orderMutation.isPending ? 'Placing order...' : 'Place Order'}
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}


export default CheckoutPage