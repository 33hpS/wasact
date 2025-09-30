import { Loader2 } from 'lucide-react'

export function LoadingFallback({ label = 'Загрузка приложения...' }: { label?: string }) {
  return (
    <div className="flex flex-col items-center justify-center gap-4 py-16 text-gray-600 animate-in fade-in">
      <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
      <span className="text-sm font-medium tracking-wide">{label}</span>
    </div>
  )
}

export default LoadingFallback
