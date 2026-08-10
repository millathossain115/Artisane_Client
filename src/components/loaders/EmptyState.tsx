import React from 'react'
import { Inbox } from 'lucide-react'

interface EmptyStateProps {
  title?: string
  message?: string
  icon?: React.ReactNode
  action?: React.ReactNode
  className?: string
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  title = 'No items found',
  message = 'There are no items to display at the moment.',
  icon,
  action,
  className = '',
}) => {
  return (
    <div
      className={`my-6 flex flex-col items-center justify-center rounded-2xl border border-dashed border-line-soft bg-surface/50 p-10 text-center ${className}`}
    >
      <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-surface-pressed text-ink-soft">
        {icon || <Inbox className="h-7 w-7" />}
      </div>
      <h3 className="mb-1 text-lg font-semibold text-ink">{title}</h3>
      <p className="mb-4 max-w-sm text-sm text-muted-light">{message}</p>
      {action && <div className="mt-2">{action}</div>}
    </div>
  )
}

export default EmptyState
