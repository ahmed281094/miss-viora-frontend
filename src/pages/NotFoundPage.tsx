import { Link } from 'react-router-dom'
import { Search, Home } from 'lucide-react'

export function NotFoundPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4 py-12">
      <div className="w-full max-w-lg rounded-3xl border border-slate-200 bg-white p-8 shadow-sm sm:p-12">
        <div className="flex flex-col items-center text-center">
          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-slate-100 text-slate-400">
            <Search className="h-10 w-10" />
          </div>

          <h1 className="mt-6 text-3xl font-semibold text-slate-900">Page not found</h1>

          <p className="mt-3 text-sm text-slate-600">
            The page you are looking for does not exist or has been moved.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              to="/"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-700"
            >
              <Home className="h-4 w-4" />
              Go to homepage
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
