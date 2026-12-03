import { useMemo } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'

import type { Product } from '../../features/products/productApi'
import { prefetchProductsPage } from '../../utils/routePrefetch'

type HomeBrandsProps = {
  products: Product[]
}

function HomeBrands({ products }: HomeBrandsProps) {
  const brands = useMemo(() => {
    const seen = new Set<string>()
    for (const product of products) {
      const brand = product.brand?.trim()
      if (brand) {
        seen.add(brand)
      }
      if (seen.size >= 10) {
        break
      }
    }
    return Array.from(seen)
  }, [products])

  if (brands.length === 0) {
    return null
  }

  return (
    <section
      aria-label="Shop by brand"
      className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-y border-black/10 py-5">
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-clay-deep">
          Shop by brand
        </p>
        <div className="flex flex-wrap items-center gap-2">
          {brands.map((brand) => (
            <Link
              className="inline-flex items-center gap-1 border border-black/10 bg-white px-3 py-1.5 text-xs font-bold text-ink transition hover:border-ink hover:bg-ink hover:text-white"
              key={brand}
              onFocus={prefetchProductsPage}
              onMouseEnter={prefetchProductsPage}
              to={`/products?brand=${encodeURIComponent(brand)}`}
            >
              {brand}
              <ArrowUpRight className="h-3 w-3 opacity-60" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

export default HomeBrands
