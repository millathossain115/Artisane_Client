import { type ReactNode, useEffect } from 'react'
import { RotateCcw, SlidersHorizontal, X } from 'lucide-react'

type MobileFilterButtonProps = {
  activeCount?: number
  onClick: () => void
}

export function MobileFilterButton({
  activeCount = 0,
  onClick,
}: MobileFilterButtonProps) {
  return (
    <button
      className="inline-flex min-h-9 shrink-0 items-center gap-1.5 border border-black/10 bg-white px-3 text-xs font-bold text-ink transition hover:border-ink sm:hidden"
      onClick={onClick}
      type="button"
    >
      <SlidersHorizontal className="h-3.5 w-3.5 text-clay-deep" />
      <span>Filters</span>
      {activeCount > 0 ? (
        <span className="bg-clay-deep px-1.5 py-0.5 text-[10px] leading-none text-white">
          {activeCount}
        </span>
      ) : null}
    </button>
  )
}

type MobileFilterModalProps = {
  children: ReactNode
  isOpen: boolean
  onClose: () => void
  onReset: () => void
  title?: string
}

export function MobileFilterModal({
  children,
  isOpen,
  onClose,
  onReset,
  title = 'Filters',
}: MobileFilterModalProps) {
  useEffect(() => {
    if (!isOpen) return
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handleKey)
    return () => document.removeEventListener('keydown', handleKey)
  }, [isOpen, onClose])

  if (!isOpen) {
    return null
  }

  return (
    <div
      aria-modal="true"
      className="fixed inset-0 z-[110] flex items-end justify-center bg-ink/55 sm:hidden"
      role="dialog"
    >
      <button
        aria-label="Close filters"
        className="absolute inset-0"
        onClick={onClose}
        type="button"
      />
      <div className="relative w-full border-t border-black/10 bg-white p-5 shadow-2xl">
        <div className="flex items-center justify-between border-b border-black/10 pb-3">
          <h3 className="text-base font-bold text-ink">{title}</h3>
          <button
            aria-label="Close filters"
            className="grid h-8 w-8 place-items-center border border-black/10 text-ink"
            onClick={onClose}
            type="button"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-4 grid gap-3">{children}</div>

        <div className="mt-5 grid grid-cols-2 gap-2 border-t border-black/10 pt-4">
          <button
            className="inline-flex min-h-10 items-center justify-center gap-1.5 border border-black/10 text-xs font-bold text-ink"
            onClick={() => {
              onReset()
              onClose()
            }}
            type="button"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset
          </button>
          <button
            className="inline-flex min-h-10 items-center justify-center bg-ink text-xs font-bold text-white"
            onClick={onClose}
            type="button"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  )
}
