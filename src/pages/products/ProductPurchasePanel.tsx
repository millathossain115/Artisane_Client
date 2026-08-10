import {
  BadgeCheck,
  CreditCard,
  Heart,
  Minus,
  PackageCheck,
  Plus,
  ShoppingBag,
  Star,
  Truck,
} from 'lucide-react'

import type { Product } from '../../features/products/productApi'
import { formatPrice, getProductCategoryName } from '../../utils/productDisplay'

type ProductPurchasePanelProps = {
  canBuy?: boolean
  isWishlisted?: boolean
  isWishlistLoading?: boolean
  isOutOfStock: boolean
  onAddToCart: () => void
  onBuyNow: () => void
  onToggleWishlist?: () => void
  onUpdateQuantity: (delta: number) => void
  product: Product
  quantity: number
}

import { useGetActivePromoQuery } from '../../features/promo/promoApi'
import { getProductPriceInfo } from '../../utils/priceUtils'

function ProductPurchasePanel({
  canBuy = true,
  isWishlisted = false,
  isWishlistLoading = false,
  isOutOfStock,
  onAddToCart,
  onBuyNow,
  onToggleWishlist,
  onUpdateQuantity,
  product,
  quantity,
}: ProductPurchasePanelProps) {
  const { data: activePromo } = useGetActivePromoQuery()
  const priceInfo = getProductPriceInfo(product.price, activePromo)

  return (
    <aside className="lg:sticky lg:top-28 lg:h-full">
      <div className="flex h-full flex-col border border-black/10 bg-white p-5 sm:p-6">
        <div className="flex items-start justify-between gap-4">
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-clay-deep">
            {getProductCategoryName(product)}
          </p>
          {canBuy ? (
            <button
              aria-label={
                isWishlisted
                  ? `Remove ${product.name} from wishlist`
                  : `Add ${product.name} to wishlist`
              }
              aria-pressed={isWishlisted}
              className="grid h-10 w-10 shrink-0 place-items-center border border-black/10 transition hover:border-ink hover:bg-surface-muted disabled:cursor-not-allowed disabled:opacity-50"
              disabled={isWishlistLoading}
              onClick={onToggleWishlist}
              type="button"
            >
              <Heart
                className={`h-4 w-4 ${
                  isWishlisted ? 'fill-clay text-clay' : ''
                }`}
              />
            </button>
          ) : null}
        </div>
        <h1 className="mt-3 text-4xl font-bold sm:text-5xl">{product.name}</h1>
        <p className="mt-3 text-sm font-semibold text-muted">
          {product.brand ?? 'Artisane Studio'}
        </p>

        <div className="mt-5 flex flex-wrap items-center gap-3">
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-bold">
              {formatPrice(priceInfo.finalPrice)}
            </span>
            {priceInfo.hasDiscount && (
              <span className="text-lg font-semibold text-muted-light line-through">
                {formatPrice(priceInfo.originalPrice)}
              </span>
            )}
          </div>
          {priceInfo.hasDiscount && (
            <span className="bg-clay px-2.5 py-1 text-xs font-bold text-white shadow">
              -{priceInfo.discountPercent}% OFF
            </span>
          )}
          <span className="inline-flex items-center gap-1 border border-clay-deep/15 bg-surface-muted px-3 py-1 text-xs font-bold text-clay-deep">
            <PackageCheck className="h-3.5 w-3.5 text-clay" />
            {product.stock} in stock
          </span>
          <span className="inline-flex items-center gap-1 bg-surface-muted px-3 py-1 text-xs font-bold text-ink-soft">
            <Star className="h-3.5 w-3.5 fill-copper text-copper" />
            New
          </span>
        </div>

        <p className="mt-6 text-sm leading-7 text-muted">
          {product.description ||
            'Curated craft product for studio work, gifting, and creative weekends.'}
        </p>

        <div className="mt-6 grid gap-3 border-y border-black/10 py-5 sm:grid-cols-2">
          <div className="flex items-start gap-3">
            <Truck className="mt-0.5 h-5 w-5 text-clay-deep" />
            <div>
              <p className="font-bold">Ready dispatch</p>
              <p className="mt-1 text-xs leading-5 text-muted">
                Packed from current stock.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <BadgeCheck className="mt-0.5 h-5 w-5 text-clay-deep" />
            <div>
              <p className="font-bold">Curated quality</p>
              <p className="mt-1 text-xs leading-5 text-muted">
                Selected for craft use.
              </p>
            </div>
          </div>
        </div>

        {canBuy ? (
          <div className="mt-6">
            <p className="text-sm font-bold">Quantity</p>
            <div className="mt-2 inline-grid grid-cols-[44px_64px_44px] overflow-hidden border border-black/10 bg-white">
              <button
                aria-label="Decrease quantity"
                className="grid h-11 place-items-center transition hover:bg-surface-muted disabled:cursor-not-allowed disabled:opacity-45"
                disabled={quantity <= 1 || isOutOfStock}
                onClick={() => onUpdateQuantity(-1)}
                type="button"
              >
                <Minus className="h-4 w-4" />
              </button>
              <span className="grid h-11 place-items-center border-x border-black/10 text-sm font-bold">
                {isOutOfStock ? 0 : quantity}
              </span>
              <button
                aria-label="Increase quantity"
                className="grid h-11 place-items-center transition hover:bg-surface-muted disabled:cursor-not-allowed disabled:opacity-45"
                disabled={quantity >= product.stock || isOutOfStock}
                onClick={() => onUpdateQuantity(1)}
                type="button"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>
          </div>
        ) : null}

        {canBuy ? (
          <div className="mt-auto grid gap-3 pt-6 sm:grid-cols-2">
            <button
              className="inline-flex min-h-12 items-center justify-center gap-2 bg-ink px-5 text-sm font-bold text-white transition hover:bg-clay-deep disabled:cursor-not-allowed disabled:opacity-50"
              disabled={isOutOfStock}
              onClick={onAddToCart}
              type="button"
            >
              <ShoppingBag className="h-4 w-4" />
              Add to cart
            </button>
            <button
              className="inline-flex min-h-12 items-center justify-center gap-2 border border-black/10 bg-surface-muted px-5 text-sm font-bold text-ink transition hover:border-ink hover:bg-white disabled:cursor-not-allowed disabled:opacity-50"
              disabled={isOutOfStock}
              onClick={onBuyNow}
              type="button"
            >
              <CreditCard className="h-4 w-4" />
              Buy now
            </button>
          </div>
        ) : (
          <p className="mt-6 bg-surface-muted px-4 py-3 text-sm font-bold text-muted">
            Admin account can manage products from dashboard. Cart and checkout
            are available for customer accounts only.
          </p>
        )}
      </div>
    </aside>
  )
}

export default ProductPurchasePanel
