import { ShieldAlert } from 'lucide-react'

type ShipmentRestrictedModalProps = {
  onClose: () => void
}

function ShipmentRestrictedModal({ onClose }: ShipmentRestrictedModalProps) {
  return (
    <div className="fixed inset-0 z-[60] grid place-items-center bg-ink/70 px-4">
      <div className="w-full max-w-md border border-black/10 bg-white p-5 shadow-[0_28px_60px_rgba(24,21,18,0.32)]">
        <div className="flex items-start gap-3">
          <span className="grid h-10 w-10 shrink-0 place-items-center bg-clay-soft text-clay">
            <ShieldAlert className="h-5 w-5" />
          </span>
          <div>
            <h2 className="text-2xl font-bold">Restricted action</h2>
            <p className="mt-2 text-sm leading-6 text-muted">
              Only super admins can create real courier shipments.
            </p>
          </div>
        </div>

        <div className="mt-5 flex justify-end">
          <button
            className="min-h-11 bg-ink px-4 text-sm font-bold text-white transition hover:bg-clay-deep"
            onClick={onClose}
            type="button"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  )
}

export default ShipmentRestrictedModal
