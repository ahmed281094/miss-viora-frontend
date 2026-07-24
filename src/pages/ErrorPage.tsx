import { Link } from 'react-router-dom'
import { TriangleAlert, Home, RotateCw } from 'lucide-react'

type ErrorPageProps = {
  error?: Error | null
  onReset?: () => void
}

export function ErrorPage({ error, onReset }: ErrorPageProps) {
  const message = error?.message ?? 'An unexpected error occurred while rendering this page.'

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4 py-12">
      <div className="w-full max-w-lg rounded-3xl border border-slate-200 bg-white p-8 shadow-sm sm:p-12">
        <div className="flex flex-col items-center text-center">
          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-rose-100 text-rose-600">
            <TriangleAlert className="h-10 w-10" />
          </div>

          <h1 className="mt-6 text-3xl font-semibold text-slate-900">Something went wrong</h1>

          <p className="mt-3 text-sm text-slate-600">
            An unexpected application error occurred. Our team has been notified.
          </p>

          {message ? (
            <details className="mt-4 w-full">
              <summary className="cursor-pointer text-left text-xs font-medium text-slate-500 hover:text-slate-700">
                Show error details
              </summary>
              <pre className="mt-2 whitespace-pre-wrap break-words text-left text-xs text-rose-600">
                {message}
              </pre>
            </details>
          ) : null}

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={onReset ?? (() => window.location.reload())}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
            >
              <RotateCw className="h-4 w-4" />
              Try again
            </button>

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
