type ProductBadgeProps = {
  children: React.ReactNode
  variant?: 'danger' | 'neutral' | 'success'
}

function ProductBadge({ children, variant = 'neutral' }: ProductBadgeProps) {
  const variantClass =
    variant === 'danger'
      ? 'bg-clay text-white shadow'
      : variant === 'success'
        ? 'border border-clay-deep/15 bg-surface-muted text-clay-deep'
        : 'bg-white text-clay-deep border border-black/10'

  return (
    <span
      className={`inline-flex items-center gap-1 rounded-[2px] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider sm:px-2.5 sm:py-1 sm:text-xs ${variantClass}`}
    >
      {children}
    </span>
  )
}

export default ProductBadge
