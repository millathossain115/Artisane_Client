import React from 'react'
import { AlertTriangle, RefreshCw } from 'lucide-react'

interface ErrorStateProps {
  title?: string
  message?: string
  onRetry?: () => void
  className?: string
}

export const ErrorState: React.FC<ErrorStateProps> = ({
  title = 'Something went wrong',
  message = 'Failed to load requested data. Please try again or refresh the page.',
  onRetry,
  className = '',
}) => {
  return (
    <div
      className={`my-6 flex flex-col items-center justify-center rounded-2xl border border-danger/20 bg-danger-soft/60 p-8 text-center backdrop-blur-sm ${className}`}
    >
      <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-danger-soft text-danger">
        <AlertTriangle className="h-6 w-6" />
      </div>
      <h3 className="mb-1 text-lg font-semibold text-danger">{title}</h3>
      <p className="mb-4 max-w-md text-sm text-danger">{message}</p>
      {onRetry && (
        <button
          onClick={onRetry}
          type="button"
          className="inline-flex items-center gap-2 rounded-xl bg-danger px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-clay transition-colors"
        >
          <RefreshCw className="h-4 w-4" />
          Retry
        </button>
      )}
    </div>
  )
}

export default ErrorState
