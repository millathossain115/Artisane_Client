import { formatOrderStatus } from '../../../../utils/orderDisplay'

type OrderStatusBadgeProps = {
  kind: 'order' | 'payment'
  value?: string
}

function OrderStatusBadge({ kind, value }: OrderStatusBadgeProps) {
  const isProblem =
    value === 'cancelled' || value === 'failed' || value === 'refunded'
  const isComplete = value === 'delivered' || value === 'paid'
  const className = isProblem
    ? 'bg-clay-soft text-clay'
    : isComplete
      ? 'bg-success-soft text-success'
      : kind === 'order'
        ? 'bg-clay-paper text-clay-deep'
        : 'bg-surface-muted text-muted'

  return (
    <span
      className={`inline-flex min-h-7 max-w-full items-center px-2.5 text-xs font-bold ${className}`}
    >
      <span className="truncate">{formatOrderStatus(value)}</span>
    </span>
  )
}

export default OrderStatusBadge
