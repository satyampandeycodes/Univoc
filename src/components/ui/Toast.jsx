import { CheckCircle2, Info } from 'lucide-react'
import { useStore } from '../../context/StoreContext'

export default function Toast() {
  const { toast } = useStore()

  if (!toast) return null

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-24 inset-x-4 sm:inset-x-auto sm:right-5 z-[90] flex max-w-[calc(100vw-2rem)] sm:max-w-md items-center gap-2.5 rounded-2xl sm:rounded-full border border-[#E2E8F0] bg-[#0D1F3C] px-4 py-2.5 text-xs sm:text-sm font-medium text-white shadow-xl transition-all"
    >
      {toast.type === 'success' ? (
        <CheckCircle2 className="h-4 w-4 text-[#C5A047]" />
      ) : (
        <Info className="h-4 w-4 text-[#B8D8F3]" />
      )}
      <span>{toast.message}</span>
    </div>
  )
}
