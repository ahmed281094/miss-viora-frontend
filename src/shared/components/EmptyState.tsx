import type { ReactNode } from 'react'
import { Package } from 'lucide-react'

type EmptyStateProps = {
  title?: string
  description?: string
  icon?: ReactNode
  action?: ReactNode
  className?: string
}

export function EmptyState({
  title = 'No results found',
  description = 'There is nothing to display here.',
  icon,
  action,
  className = '',
}: EmptyStateProps) {
  return (
    <div
      className={`flex min-h-[160px] flex-col items-center justify-center rounded-3xl border border-slate-200 bg-slate-50 p-6 text-center ${className}`}
    >
      <div className="mb-4 rounded-full bg-slate-100 p-4">
        {icon ?? <Package className="h-8 w-8 text-slate-400" />}
      </div>

      <h3 className="text-lg font-semibold text-slate-900">
        {title}
      </h3>

      <p className="mt-2 text-sm text-slate-600">
        {description}
      </p>

      {action ? (
        <div className="mt-6">
          {action}
        </div>
      ) : null}
    </div>
  )
}