import { LoaderCircle } from 'lucide-react'

type LoadingStateProps = {
  text?: string
  className?: string
}

export function LoadingState({
  text = 'Loading...',
  className = '',
}: LoadingStateProps) {
  return (
    <div
      className={`flex min-h-[160px] items-center justify-center gap-3 rounded-3xl border border-slate-200 bg-white p-6 ${className}`}
    >
      <LoaderCircle className="h-6 w-6 animate-spin text-slate-500" />
      <span className="text-sm text-slate-600">{text}</span>
    </div>
  )
}
