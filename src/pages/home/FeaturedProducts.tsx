import { ArrowRight, BadgeCheck } from 'lucide-react'
import { Link } from 'react-router-dom'

import { ErrorState } from '../../components/loaders'
import ProductTile from '../../components/product/ProductTile'
import type { Product } from '../../features/products/productApi'
import { prefetchProductsPage } from '../../utils/routePrefetch'
import { HomeProductGridSkeleton } from './HomeSkeletons'

const quickFilters = [
  { label: 'Under $25', to: '/products?maxPrice=25' },
  { label: 'In stock', to: '/products?stock=in-stock' },
  { label: 'Top rated', to: '/products?minRating=4' },
  { label: 'Newest', to: '/products?sort=newest' },
  { label: 'Kits', to: '/products?search=kit' },
]

type FeaturedProductsProps = {
  hasError: boolean
  isLoading: boolean
  products: Product[]
}

function FeaturedProducts({
  hasError,
  isLoading,
  products,
}: FeaturedProductsProps) {
  return (
    <section
      className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8"
      id="products"
    >
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-clay-deep">
            Craft catalog
          </p>
          <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
            Featured products
          </h2>
        </div>
        <div className="flex flex-col items-start gap-3 sm:items-end">
          <div className="flex items-center gap-2 text-sm font-bold text-ink-soft">
            <BadgeCheck className="h-4 w-4 text-clay-deep" />
            Cart and wishlist ready
          </div>
          <Link
            className="inline-flex items-center gap-2 bg-ink px-5 py-3 text-sm font-bold text-white transition hover:bg-clay-deep"
            onFocus={prefetchProductsPage}
            onMouseEnter={prefetchProductsPage}
            to="/products"
          >
            Explore more
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-2">
        {quickFilters.map((filter) => (
          <Link
            className="border border-black/10 bg-white px-3.5 py-1.5 text-xs font-bold text-ink transition hover:border-ink hover:bg-ink hover:text-white"
            key={filter.label}
            onFocus={prefetchProductsPage}
            onMouseEnter={prefetchProductsPage}
            to={filter.to}
          >
            {filter.label}
          </Link>
        ))}
      </div>

      {hasError ? (
        <ErrorState
          title="Unable to load products"
          message="Failed to fetch featured product collection."
          onRetry={() => window.location.reload()}
        />
      ) : null}

      <div className="mt-8">
        {isLoading ? (
          <HomeProductGridSkeleton count={8} />
        ) : (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4">
            {products.map((product) => (
              <ProductTile key={product._id} product={product} />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}

export default FeaturedProducts
