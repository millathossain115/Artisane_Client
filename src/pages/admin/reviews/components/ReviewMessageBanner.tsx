import { AlertCircle, CheckCircle2, X } from 'lucide-react'

import type { AdminReviewMessage } from '../reviewAdminUtils'

type ReviewMessageBannerProps = {
  message: AdminReviewMessage
  onClose: () => void
}

function ReviewMessageBanner({ message, onClose }: ReviewMessageBannerProps) {
  return (
    <div
      className={`mb-5 flex items-start justify-between gap-3 border px-4 py-3 text-sm font-bold ${
        message.type === 'error'
          ? 'border-copper/30 bg-clay-soft text-clay'
          : 'border-success-strong/20 bg-success-soft text-success'
      }`}
    >
      <span className="flex items-center gap-2">
        {message.type === 'error' ? (
          <AlertCircle className="h-4 w-4" />
        ) : (
          <CheckCircle2 className="h-4 w-4" />
        )}
        {message.text}
      </span>
      <button
        aria-label="Close review message"
        className="grid h-7 w-7 shrink-0 place-items-center border border-current/20"
        onClick={onClose}
        type="button"
      >
        <X className="h-3.5 w-3.5" />
      </button>
    </div>
  )
}

export default ReviewMessageBanner
