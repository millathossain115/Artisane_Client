import { useState } from 'react'
import { ArrowUpRight, ChevronDown, Globe2, ImageOff } from 'lucide-react'
import { Link } from 'react-router-dom'

import { API_BASE_URL } from '../../../config/api'
import {
  type Category,
  useGetCategoriesQuery,
} from '../../../features/categories/categoryApi'
import { useGetProductsQuery } from '../../../features/products/productApi'
import {
  formatPrice,
  getCategoryProductsUrl,
  getProductImage,
  getProductUrl,
} from '../../../utils/productDisplay'
import {
  prefetchCategoriesPage,
  prefetchProductsPage,
} from '../../../utils/routePrefetch'

const FEATURED_CATEGORY_LIMIT = 6

type NavbarCategoryNavProps = {
  fullWidth?: boolean
}

function getCategoryImageUrl(image?: string) {
  if (!image) {
    return ''
  }

  if (image.startsWith('http')) {
    return image
  }

  return `${API_BASE_URL.replace('/api/v1', '')}${image}`
}

function formatProductCount(productCount: number) {
  return `${productCount} ${productCount === 1 ? 'product' : 'products'}`
}

function CategoryProductCount({ categoryId }: { categoryId: string }) {
  const {
    data: productList,
    isError,
    isLoading,
  } = useGetProductsQuery({
    category: categoryId,
    limit: 1,
    page: 1,
  })
  const productCount = productList?.meta.total ?? productList?.data.length ?? 0

  if (isLoading) {
    return (
      <span className="text-[11px] font-semibold text-muted-light">
        Loading count
      </span>
    )
  }

  if (isError) {
    return (
      <span className="text-[11px] font-semibold text-clay">
        Count unavailable
      </span>
    )
  }

  return (
    <span className="text-[11px] font-bold text-clay-deep">
      {formatProductCount(productCount)}
    </span>
  )
}

function NavbarCategoryNav({ fullWidth = false }: NavbarCategoryNavProps) {
  const [activePanel, setActivePanel] = useState('')
  const containerClass = fullWidth
    ? 'mx-auto flex w-full items-center gap-1 px-4 py-1.5 sm:overflow-x-auto sm:px-6 lg:px-8'
    : 'mx-auto flex max-w-7xl items-center gap-1 px-4 py-1.5 sm:overflow-x-auto sm:px-6 lg:px-8'
  const panelContainerClass = fullWidth
    ? 'mx-auto w-full px-4 py-6 sm:px-6 lg:px-8'
    : 'mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8'
  const activePanelContainerClass = fullWidth
    ? 'mx-auto flex w-full flex-col gap-4 px-4 py-3.5 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8'
    : 'mx-auto flex max-w-7xl flex-col gap-4 px-4 py-3.5 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8'
  const activeCategoryId =
    activePanel && activePanel !== 'all-categories' ? activePanel : ''
  const { data: categoryList, isLoading: isCategoriesLoading } =
    useGetCategoriesQuery({
      limit: 100,
      page: 1,
      sortBy: 'name',
      sortOrder: 'asc',
    })
  const { data: categoryProductList, isFetching: isCategoryProductsFetching } =
    useGetProductsQuery(
      {
        category: activeCategoryId,
        limit: 4,
        page: 1,
      },
      { skip: !activeCategoryId },
    )
  const categories: Category[] = (categoryList?.data ?? []).filter(
    (category) => category.isActive !== false,
  )
  const featuredCategories = categories.slice(0, FEATURED_CATEGORY_LIMIT)
  const categoryProducts = categoryProductList?.data ?? []
  const activeCategoryProductCount =
    categoryProductList?.meta.total ?? categoryProducts.length
  const activeCategory = categories.find(
    (category) => category._id === activeCategoryId,
  )

  return (
    <div
      className="relative hidden border-t border-line bg-clay-paper/90 backdrop-blur-sm sm:block"
      onMouseLeave={() => setActivePanel('')}
    >
      <nav className={containerClass}>
        <Link
          className="group relative inline-flex shrink-0 items-center gap-1.5 px-3 py-2 text-xs font-semibold uppercase tracking-wider text-ink-soft transition-colors duration-200 hover:text-ink"
          onClick={() => setActivePanel('')}
          onFocus={() => {
            setActivePanel('all-categories')
            prefetchCategoriesPage()
          }}
          onMouseEnter={() => {
            setActivePanel('all-categories')
            prefetchCategoriesPage()
          }}
          to="/categories"
        >
          <span>Categories</span>
          <ChevronDown className="h-3.5 w-3.5 transition-transform duration-200 group-hover:rotate-180" />
          <span
            className={`absolute bottom-0 left-3 right-3 h-[2px] bg-ink-soft transition-transform duration-300 origin-left ${
              activePanel === 'all-categories'
                ? 'scale-x-100'
                : 'scale-x-0 group-hover:scale-x-100'
            }`}
          />
        </Link>

        {isCategoriesLoading
          ? Array.from({ length: 5 }).map((_, index) => (
              <span
                className="hidden h-8 w-24 shrink-0 animate-pulse bg-line-soft sm:block"
                key={index}
              />
            ))
          : featuredCategories.map((category) => (
              <Link
                className="group relative hidden shrink-0 px-3 py-2 text-xs font-semibold uppercase tracking-wider text-ink-soft transition-colors duration-200 hover:text-ink sm:block"
                key={category._id}
                onClick={() => setActivePanel('')}
                onFocus={() => {
                  setActivePanel(category._id)
                  prefetchProductsPage()
                }}
                onMouseEnter={() => {
                  setActivePanel(category._id)
                  prefetchProductsPage()
                }}
                to={getCategoryProductsUrl(category)}
              >
                <span>{category.name}</span>
                <span
                  className={`absolute bottom-0 left-3 right-3 h-[2px] bg-ink-soft transition-transform duration-300 origin-left ${
                    activePanel === category._id
                      ? 'scale-x-100'
                      : 'scale-x-0 group-hover:scale-x-100'
                  }`}
                />
              </Link>
            ))}
      </nav>

      {activePanel === 'all-categories' ? (
        <div className="absolute left-0 right-0 top-full z-40 hidden border-t border-black/10 bg-white shadow-[0_28px_60px_rgba(24,21,18,0.18)] backdrop-blur-sm sm:block">
          <div className={panelContainerClass}>
            <div className="mb-4 flex items-center justify-between border-b border-black/10 pb-3">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-clay-deep">
                  Artisane Catalog
                </p>
                <h3 className="text-lg font-bold text-ink">
                  Explore All Categories
                </h3>
              </div>
              <Link
                className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-clay-deep transition hover:text-ink"
                onClick={() => setActivePanel('')}
                to="/categories"
              >
                View all page <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="grid gap-3.5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
              {categories.length ? (
                categories.map((category) => {
                  const imageUrl = getCategoryImageUrl(category.image)

                  return (
                    <Link
                      className="group flex items-center gap-3.5 border border-black/10 bg-white p-2.5 transition-all duration-200 hover:-translate-y-0.5 hover:border-ink hover:bg-surface-muted hover:shadow-sm"
                      key={category._id}
                      onClick={() => setActivePanel('')}
                      to={getCategoryProductsUrl(category)}
                    >
                      <span className="grid h-12 w-12 shrink-0 place-items-center overflow-hidden bg-surface-muted text-clay-deep transition-transform duration-300 group-hover:scale-105">
                        {imageUrl ? (
                          <img
                            alt={category.name}
                            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
                            src={imageUrl}
                          />
                        ) : (
                          <Globe2 className="h-5 w-5" />
                        )}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="flex items-center justify-between gap-1">
                          <span className="block truncate text-sm font-bold text-ink transition-colors group-hover:text-clay-deep">
                            {category.name}
                          </span>
                          <ArrowUpRight className="h-3.5 w-3.5 shrink-0 opacity-0 transition-opacity duration-200 text-clay-deep group-hover:opacity-100" />
                        </span>
                        <CategoryProductCount categoryId={category._id} />
                      </span>
                    </Link>
                  )
                })
              ) : (
                <p className="col-span-full py-4 text-center text-sm font-semibold text-muted">
                  No categories available.
                </p>
              )}
            </div>
          </div>
        </div>
      ) : null}

      {activeCategory ? (
        <div className="absolute left-0 right-0 top-full z-40 hidden border-t border-black/10 bg-white/95 shadow-[0_20px_40px_rgba(24,21,18,0.15)] backdrop-blur-md sm:block">
          <div className={activePanelContainerClass}>
            <div className="flex shrink-0 items-center gap-3 lg:border-r lg:border-black/10 lg:pr-6">
              <span className="grid h-12 w-12 shrink-0 place-items-center overflow-hidden border border-black/10 bg-surface-muted text-clay-deep">
                {getCategoryImageUrl(activeCategory.image) ? (
                  <img
                    alt={activeCategory.name}
                    className="h-full w-full object-cover"
                    src={getCategoryImageUrl(activeCategory.image)}
                  />
                ) : (
                  <Globe2 className="h-6 w-6 text-clay-deep" />
                )}
              </span>
              <div>
                <span className="block text-xs font-bold uppercase tracking-[0.16em] text-clay-deep">
                  {activeCategory.name}
                </span>
                <span className="mt-0.5 block text-xs font-semibold text-muted">
                  {isCategoryProductsFetching
                    ? 'Loading products...'
                    : formatProductCount(activeCategoryProductCount)}
                </span>
              </div>
              <Link
                className="ml-auto inline-flex min-h-8 items-center gap-1 bg-ink px-3 text-xs font-bold text-white transition hover:bg-clay-deep lg:ml-2"
                onClick={() => setActivePanel('')}
                to={getCategoryProductsUrl(activeCategory)}
              >
                View all <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="grid flex-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
              {isCategoryProductsFetching ? (
                Array.from({ length: 4 }).map((_, index) => (
                  <div
                    className="h-16 animate-pulse bg-surface-muted"
                    key={index}
                  />
                ))
              ) : categoryProducts.length ? (
                categoryProducts.map((product) => {
                  const imageUrl = getProductImage(product)

                  return (
                    <Link
                      className="group flex items-center gap-3 border border-black/10 bg-white p-2 transition-all duration-200 hover:-translate-y-0.5 hover:border-ink hover:bg-surface-muted"
                      key={product._id}
                      onClick={() => setActivePanel('')}
                      to={getProductUrl(product)}
                    >
                      <span className="grid h-12 w-12 shrink-0 place-items-center overflow-hidden bg-surface-muted text-clay-deep">
                        {imageUrl ? (
                          <img
                            alt={product.name}
                            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
                            src={imageUrl}
                          />
                        ) : (
                          <ImageOff className="h-4 w-4" />
                        )}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-xs font-bold text-ink transition-colors group-hover:text-clay-deep">
                          {product.name}
                        </span>
                        <span className="mt-0.5 block text-xs font-bold text-clay-deep">
                          {formatPrice(product.price)}
                        </span>
                      </span>
                      <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-clay-deep opacity-0 transition-opacity duration-200 group-hover:opacity-100" />
                    </Link>
                  )
                })
              ) : (
                <p className="py-2 text-xs font-semibold text-muted">
                  No products found in this category.
                </p>
              )}
            </div>
          </div>
        </div>
      ) : null}
    </div>
  )
}

export default NavbarCategoryNav
