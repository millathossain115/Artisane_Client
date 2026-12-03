import { ErrorState } from '../../components/loaders'
import { useCallback, useEffect, useRef, useState } from 'react'
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react'
import { Link } from 'react-router-dom'

import type { Category } from '../../features/categories/categoryApi'
import { getAssetUrl, getCategoryProductsUrl } from '../../utils/productDisplay'
import { prefetchProductsPage } from '../../utils/routePrefetch'
import { categoryFallbackImages, craftNotes } from './homeContent'
import { HomeCategoryRailSkeleton } from './HomeSkeletons'

type HomeCategoriesProps = {
  categories: Category[]
  hasError: boolean
  isLoading: boolean
}

function getCategoryImage(category: Category, index: number) {
  return (
    getAssetUrl(category.image, 600) ??
    categoryFallbackImages[index % categoryFallbackImages.length]
  )
}

function HomeCategories({
  categories,
  hasError,
  isLoading,
}: HomeCategoriesProps) {
  const railRef = useRef<HTMLDivElement>(null)
  const [scrollState, setScrollState] = useState({
    canScrollNext: false,
    canScrollPrevious: false,
  })

  const updateScrollState = useCallback(() => {
    const rail = railRef.current

    if (!rail) {
      return
    }

    const maxScrollLeft = rail.scrollWidth - rail.clientWidth

    setScrollState({
      canScrollNext: rail.scrollLeft < maxScrollLeft - 8,
      canScrollPrevious: rail.scrollLeft > 8,
    })
  }, [])

  useEffect(() => {
    const rail = railRef.current

    if (!rail) {
      return
    }

    updateScrollState()
    rail.addEventListener('scroll', updateScrollState, { passive: true })
    window.addEventListener('resize', updateScrollState)

    return () => {
      rail.removeEventListener('scroll', updateScrollState)
      window.removeEventListener('resize', updateScrollState)
    }
  }, [categories.length, isLoading, updateScrollState])

  function scrollCategoryRail(direction: 'next' | 'previous') {
    const rail = railRef.current

    if (!rail) {
      return
    }

    const distance = Math.max(288, rail.clientWidth * 0.82)

    rail.scrollBy({
      behavior: 'smooth',
      left: direction === 'next' ? distance : -distance,
    })
  }

  return (
    <section
      className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8"
      id="categories"
    >
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-clay-deep">
            Categories
          </p>
          <h2 className="mt-3 text-3xl font-bold sm:text-4xl">Shop by craft</h2>
        </div>
        <Link
          className="inline-flex items-center gap-2 text-sm font-bold text-ink"
          to="/categories"
        >
          View all categories
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      {hasError ? (
        <ErrorState
          title="Could not load categories"
          message="We failed to retrieve craft categories."
          onRetry={() => window.location.reload()}
        />
      ) : null}

      <div className="relative mt-8">
        <button
          aria-label="Previous categories"
          className="absolute left-2 top-1/2 z-20 grid h-11 w-11 -translate-y-1/2 place-items-center border border-white/60 bg-white/92 text-ink backdrop-blur transition hover:bg-ink hover:text-white disabled:pointer-events-none disabled:opacity-35 sm:-left-5"
          disabled={!scrollState.canScrollPrevious}
          onClick={() => scrollCategoryRail('previous')}
          type="button"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>

        <div
          className="category-craft-scroll flex scroll-px-4 gap-4 overflow-x-auto scroll-smooth pb-1"
          ref={railRef}
        >
          {isLoading ? (
            <HomeCategoryRailSkeleton />
          ) : (
            categories.map((category, index) => (
              <Link
                className="group relative h-72 w-72 shrink-0 overflow-hidden bg-ink"
                key={category._id}
                onFocus={prefetchProductsPage}
                onMouseEnter={prefetchProductsPage}
                to={getCategoryProductsUrl(category)}
              >
                <img
                  alt={`${category.name} category`}
                  className="absolute inset-0 h-full w-full object-cover opacity-76 transition duration-500 group-hover:scale-105 group-hover:opacity-90"
                  decoding="async"
                  loading="lazy"
                  src={getCategoryImage(category, index)}
                />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(24,21,18,0.04),rgba(24,21,18,0.84))]" />
                <div className="relative flex h-full flex-col justify-end p-5 text-white">
                  <p className="text-sm font-bold text-peach">
                    {category.slug}
                  </p>
                  <h3 className="mt-2 text-3xl font-bold">{category.name}</h3>
                  <p className="mt-3 line-clamp-2 text-sm leading-6 text-white/76">
                    {category.description ??
                      craftNotes[index % craftNotes.length]}
                  </p>
                </div>
              </Link>
            ))
          )}
        </div>

        <button
          aria-label="Next categories"
          className="absolute right-2 top-1/2 z-20 grid h-11 w-11 -translate-y-1/2 place-items-center border border-white/60 bg-white/92 text-ink backdrop-blur transition hover:bg-ink hover:text-white disabled:pointer-events-none disabled:opacity-35 sm:-right-5"
          disabled={!scrollState.canScrollNext}
          onClick={() => scrollCategoryRail('next')}
          type="button"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>
    </section>
  )
}

export default HomeCategories
