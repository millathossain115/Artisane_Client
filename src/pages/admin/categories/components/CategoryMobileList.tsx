import { Link } from 'react-router-dom'
import { Eye, EyeOff, Globe2, Pencil, Trash2 } from 'lucide-react'

import type { ViewMode } from '../../../../components/layout/ViewModeToggle'
import type { Category } from '../../../../features/categories/categoryApi'
import { getCategoryProductsUrl } from '../../../../utils/productDisplay'
import {
  formatDate,
  getCategoryImageUrl,
  isCategoryActive,
} from '../categoryTableUtils'
import CategoryProductCount from './CategoryProductCount'

type CategoryMobileListProps = {
  categories: Category[]
  isUpdating: boolean
  onDelete: (category: Category) => void
  onEdit: (category: Category) => void
  onToggleStatus: (category: Category) => void
  totalCategories: number
  viewMode?: ViewMode
}

function CategoryMobileList({
  categories,
  isUpdating,
  onDelete,
  onEdit,
  onToggleStatus,
  totalCategories,
  viewMode = 'table',
}: CategoryMobileListProps) {
  return (
    <div
      className={
        viewMode === 'card'
          ? 'grid gap-3 p-4 md:grid-cols-2 2xl:grid-cols-3'
          : 'grid gap-3 p-4 lg:hidden'
      }
    >
      {categories.length ? (
        categories.map((category) => {
          const imageUrl = getCategoryImageUrl(category)
          const categoryIsActive = isCategoryActive(category)

          return (
            <article
              className="border border-black/10 bg-white p-4"
              key={category._id}
            >
              <div className="flex items-start gap-3">
                <Link
                  className="grid h-16 w-16 shrink-0 place-items-center overflow-hidden bg-surface-muted text-clay-deep"
                  to={getCategoryProductsUrl(category)}
                >
                  {imageUrl ? (
                    <img
                      alt=""
                      className="h-full w-full object-cover"
                      src={imageUrl}
                    />
                  ) : (
                    <Globe2 className="h-5 w-5" />
                  )}
                </Link>
                <div className="min-w-0 flex-1">
                  <Link
                    className="line-clamp-2 font-bold hover:underline"
                    to={getCategoryProductsUrl(category)}
                  >
                    {category.name}
                  </Link>
                  <p className="mt-1 text-xs font-semibold text-muted">
                    {category._id.slice(-8).toUpperCase()}
                  </p>
                  <p className="mt-2 line-clamp-2 text-sm text-muted">
                    {category.description || 'No description added.'}
                  </p>
                </div>
              </div>

              <div className="mt-3 flex flex-wrap gap-2 border-t border-black/10 pt-3">
                <span className="inline-flex min-h-8 items-center bg-surface-muted px-2 text-xs font-bold text-muted">
                  Products
                </span>
                <CategoryProductCount categoryId={category._id} />
                <button
                  className={`inline-flex min-h-8 items-center gap-2 border px-2 text-xs font-bold transition ${
                    categoryIsActive
                      ? 'border-clay-deep/15 bg-surface-muted text-clay-deep hover:border-clay-deep'
                      : 'border-copper/30 bg-clay-soft text-clay hover:border-clay'
                  } disabled:cursor-not-allowed disabled:opacity-60`}
                  disabled={isUpdating}
                  onClick={() => onToggleStatus(category)}
                  type="button"
                >
                  {categoryIsActive ? (
                    <Eye className="h-4 w-4" />
                  ) : (
                    <EyeOff className="h-4 w-4" />
                  )}
                  {categoryIsActive ? 'Active' : 'Inactive'}
                </button>
                <span className="inline-flex min-h-8 items-center bg-surface-muted px-2 text-xs font-bold text-muted">
                  {formatDate(category.createdAt)}
                </span>
              </div>

              <div className="mt-3 flex justify-end gap-2">
                <button
                  aria-label={`Update ${category.name}`}
                  className="grid h-9 w-9 place-items-center border border-black/10 text-ink transition hover:border-ink hover:bg-white"
                  onClick={() => onEdit(category)}
                  type="button"
                >
                  <Pencil className="h-4 w-4" />
                </button>
                <button
                  aria-label={`Delete ${category.name}`}
                  className="grid h-9 w-9 place-items-center border border-copper/25 text-clay transition hover:border-clay hover:bg-clay-soft"
                  onClick={() => onDelete(category)}
                  type="button"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </article>
          )
        })
      ) : (
        <p className="border border-black/10 bg-surface-muted p-5 text-center text-sm font-semibold text-muted">
          {totalCategories
            ? 'No categories match the current filters.'
            : 'No categories found.'}
        </p>
      )}
    </div>
  )
}

export default CategoryMobileList
