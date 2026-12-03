import { ImageOff } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useGetActivePromoQuery } from '../../features/promo/promoApi'
import type { Product } from '../../features/products/productApi'
import { getProductPriceInfo } from '../../utils/priceUtils'
import { prefetchProductDetailsPage } from '../../utils/routePrefetch'
import ProductBadge from './ProductBadge'
import {
  formatPrice,
  getAssetUrl,
  getProductCategoryName,
  getProductUrl,
} from '../../utils/productDisplay'

type ProductShelfCardProps = {
  product: Product
}

function ProductShelfCard({ product }: ProductShelfCardProps) {
  const imageUrl = getAssetUrl(product.images?.[0], 600)
  const { data: activePromo } = useGetActivePromoQuery()
  const priceInfo = getProductPriceInfo(product.price, activePromo)

  return (
    <Link
      className="group block overflow-hidden border border-black/10 bg-white transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_34px_rgba(24,21,18,0.12)]"
      onFocus={prefetchProductDetailsPage}
      onMouseEnter={prefetchProductDetailsPage}
      to={getProductUrl(product)}
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-surface-muted">
        {imageUrl ? (
          <img
            alt={product.name}
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
            decoding="async"
            loading="lazy"
            src={imageUrl}
          />
        ) : (
          <div className="grid h-full place-items-center text-clay-deep">
            <ImageOff className="h-7 w-7" />
          </div>
        )}
        {priceInfo.hasDiscount && (
          <div className="absolute left-1.5 top-1.5 sm:left-3 sm:top-3">
            <ProductBadge variant="danger">
              -{priceInfo.discountPercent}% OFF
            </ProductBadge>
          </div>
        )}
      </div>
      <div className="p-2 sm:p-4">
        <p className="truncate text-[10px] font-bold uppercase tracking-[0.08em] text-clay-deep sm:text-xs sm:tracking-[0.12em]">
          {getProductCategoryName(product)}
        </p>
        <h3 className="mt-2 line-clamp-2 min-h-8 text-xs font-bold leading-snug sm:min-h-10 sm:text-base">
          {product.name}
        </h3>
        <div className="mt-2 flex items-baseline gap-1.5 sm:mt-3">
          <span className="text-sm font-bold sm:text-lg">
            {formatPrice(priceInfo.finalPrice)}
          </span>
          {priceInfo.hasDiscount && (
            <span className="text-xs font-semibold text-muted-light line-through">
              {formatPrice(priceInfo.originalPrice)}
            </span>
          )}
        </div>
      </div>
    </Link>
  )
}

export default ProductShelfCard
