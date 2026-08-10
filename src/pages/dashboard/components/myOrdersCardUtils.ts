export function getPaginationItems(currentPage: number, totalPage: number) {
  const safeTotalPage = Math.max(1, totalPage)
  const start = Math.max(1, Math.min(currentPage - 1, safeTotalPage - 2))
  const end = Math.min(safeTotalPage, start + 2)

  return Array.from({ length: end - start + 1 }, (_, index) => start + index)
}

export function getOrderStatusBadgeClass(status?: string) {
  switch (status) {
    case 'cancelled':
      return 'bg-clay-soft text-clay'
    case 'delivered':
      return 'bg-success-soft text-success'
    case 'shipped':
      return 'bg-info-soft text-info'
    case 'processing':
      return 'bg-warning-soft text-warning'
    default:
      return 'bg-clay-paper text-clay-deep'
  }
}

export function getPaymentStatusBadgeClass(status?: string) {
  switch (status) {
    case 'paid':
      return 'bg-success-soft text-success'
    case 'failed':
    case 'unpaid':
      return 'bg-clay-soft text-clay'
    case 'refunded':
      return 'bg-info-soft text-info'
    default:
      return 'bg-warning-soft text-warning'
  }
}
