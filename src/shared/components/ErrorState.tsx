import { CircleAlert } from 'lucide-react'

type ErrorStateProps = {
  title?: string
  message?: string
  className?: string
}

export function ErrorState({
  title = 'Something went wrong',
  message,
  className = '',
}: ErrorStateProps) {
  return (
    <div
      className={`flex min-h-[160px] flex-col items-center justify-center rounded-3xl border border-rose-100 bg-rose-50 p-6 text-center ${className}`}
    >
      <CircleAlert className="mb-4 h-8 w-8 text-rose-500" />

      <h3 className="text-lg font-semibold text-rose-700">
        {title}
      </h3>

      {message ? (
        <p className="mt-2 text-sm text-rose-600">
          {message}
        </p>
      ) : null}
    </div>
  )
}