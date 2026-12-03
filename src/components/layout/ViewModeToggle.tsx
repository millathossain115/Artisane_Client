import { LayoutGrid, Table2 } from 'lucide-react'

export type ViewMode = 'table' | 'card'

type ViewModeToggleProps = {
  onChange: (mode: ViewMode) => void
  value: ViewMode
}

function ViewModeToggle({ onChange, value }: ViewModeToggleProps) {
  return (
    <div
      aria-label="View mode"
      className="hidden border border-black/10 bg-white lg:inline-flex"
      role="group"
    >
      <button
        aria-pressed={value === 'table'}
        className={`inline-flex min-h-9 items-center gap-1.5 px-3 text-xs font-bold transition ${
          value === 'table'
            ? 'bg-ink text-white'
            : 'text-ink-soft hover:bg-surface-muted hover:text-ink'
        }`}
        onClick={() => onChange('table')}
        type="button"
      >
        <Table2 className="h-3.5 w-3.5" />
        Table
      </button>
      <button
        aria-pressed={value === 'card'}
        className={`inline-flex min-h-9 items-center gap-1.5 border-l border-black/10 px-3 text-xs font-bold transition ${
          value === 'card'
            ? 'bg-ink text-white'
            : 'text-ink-soft hover:bg-surface-muted hover:text-ink'
        }`}
        onClick={() => onChange('card')}
        type="button"
      >
        <LayoutGrid className="h-3.5 w-3.5" />
        Cards
      </button>
    </div>
  )
}

export default ViewModeToggle
