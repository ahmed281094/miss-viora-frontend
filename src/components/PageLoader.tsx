import { LoaderCircle } from 'lucide-react'

export function PageLoader() {
  return (
    <div className="flex min-h-[200px] items-center justify-center">
      <LoaderCircle className="h-8 w-8 animate-spin text-slate-400" />
    </div>
  )
}
