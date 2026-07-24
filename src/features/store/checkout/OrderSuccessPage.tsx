import { Link } from 'react-router-dom'
import { CheckCircle } from 'lucide-react'
import { Seo } from '../../../components/Seo'

 function OrderSuccessPage() {
  return (
    <div className="mx-auto flex max-w-7xl flex-col items-center gap-8 px-4 py-16 sm:px-6 lg:px-8">
      <Seo title="Order Success" description="Your Miss Viora order has been placed successfully. Thank you for your purchase." />
      <div className="flex h-24 w-24 items-center justify-center rounded-full bg-stone-100">
        <CheckCircle className="h-14 w-14 text-stone-900" />
      </div>
      <div className="text-center">
        <h1 className="text-3xl font-semibold text-stone-900">Order placed successfully!</h1>
        <p className="mt-4 text-stone-500">Thank you for your order. We'll process it as soon as possible.</p>
      </div>
      <Link
        to="/products"
        className="rounded-full bg-stone-900 px-6 py-3 text-sm font-medium text-white transition hover:bg-stone-700"
      >
        Continue shopping
      </Link>
    </div>
  )
}

export default OrderSuccessPage