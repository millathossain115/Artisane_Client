import {
  ChevronLeft,
  ChevronRight,
  ImageOff,
  Pencil,
  Trash2,
} from 'lucide-react'
import type { Dispatch, SetStateAction } from 'react'
import { Link } from 'react-router-dom'

import type { ViewMode } from '../../../../components/layout/ViewModeToggle'
import type { Product } from '../../../../features/products/productApi'
import { getProductUrl } from '../../../../utils/productDisplay'
import {
  formatCurrency,
  formatDate,
  getCategoryName,
  getProductImageUrl,
} from '../productTableUtils'

type ProductRowsTableProps = {
  onDelete: (product: Product) => void
  onEdit: (product: Product) => void
  products: Product[]
  resultEnd: number
  resultStart: number
  safeCurrentPage: number
  setCurrentPage: Dispatch<SetStateAction<number>>
  totalPages: number
  totalProducts: number
  viewMode?: ViewMode
}

function ProductRowsTable({
  onDelete,
  onEdit,
  products,
  resultEnd,
  resultStart,
  safeCurrentPage,
  setCurrentPage,
  totalPages,
  totalProducts,
  viewMode = 'table',
}: ProductRowsTableProps) {
  return (
    <div>
      <div
        className={
          viewMode === 'card'
            ? 'grid gap-3 p-4 md:grid-cols-2 2xl:grid-cols-3'
            : 'grid gap-3 p-4 lg:hidden'
        }
      >
        {products.length ? (
          products.map((product) => {
            const imageUrl = getProductImageUrl(product.images?.[0])
            const productUrl = getProductUrl(product)

            return (
              <article
                className="border border-black/10 bg-white p-4"
                key={product._id}
              >
                <div className="flex items-start gap-3">
                  <Link
                    aria-label={`View ${product.name}`}
                    className="grid h-16 w-16 shrink-0 place-items-center overflow-hidden border border-black/10 bg-surface-muted text-muted"
                    to={productUrl}
                  >
                    {imageUrl ? (
                      <img
                        alt=""
                        className="h-full w-full object-cover"
                        src={imageUrl}
                      />
                    ) : (
                      <ImageOff className="h-5 w-5" />
                    )}
                  </Link>

                  <div className="min-w-0 flex-1">
                    <Link
                      className="line-clamp-2 font-bold text-ink hover:text-clay-deep hover:underline"
                      to={productUrl}
                    >
                      {product.name}
                    </Link>
                    <p className="mt-1 truncate text-xs font-semibold text-muted">
                      {product.brand || 'Artisane'}
                    </p>
                    <div className="mt-2 flex flex-wrap gap-2">
                      <span className="bg-clay-paper px-2 py-1 text-xs font-bold text-clay-deep">
                        {getCategoryName(product.category)}
                      </span>
                      <span className="bg-surface-muted px-2 py-1 text-xs font-bold text-ink">
                        {formatCurrency(product.price)}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-black/10 pt-3">
                  {product.stock > 0 ? (
                    <span className="inline-flex items-center gap-1.5 bg-success-soft px-2 py-1 text-xs font-bold text-success">
                      <span className="h-1.5 w-1.5 bg-success" />
                      {product.stock} in stock
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 bg-clay-soft px-2 py-1 text-xs font-bold text-clay">
                      <span className="h-1.5 w-1.5 bg-clay" />
                      Out of stock
                    </span>
                  )}

                  <div className="flex gap-2">
                    <button
                      aria-label={`Edit ${product.name}`}
                      className="grid h-9 w-9 place-items-center border border-black/10 bg-white text-ink transition hover:border-ink"
                      onClick={() => onEdit(product)}
                      type="button"
                    >
                      <Pencil className="h-4 w-4" />
                    </button>
                    <button
                      aria-label={`Delete ${product.name}`}
                      className="grid h-9 w-9 place-items-center border border-copper/25 bg-white text-clay transition hover:border-clay hover:bg-clay-soft"
                      onClick={() => onDelete(product)}
                      type="button"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </article>
            )
          })
        ) : (
          <p className="border border-black/10 bg-surface-muted p-5 text-center text-sm font-semibold text-muted">
            No products match your current search or category filter.
          </p>
        )}
      </div>

      <div
        className={
          viewMode === 'card' ? 'hidden' : 'hidden overflow-hidden lg:block'
        }
      >
        <table className="w-full table-fixed border-collapse text-left text-sm">
          <thead className="bg-surface-muted text-xs uppercase text-muted">
            <tr>
              <th className="w-[40%] px-3 py-3 2xl:px-5">Product</th>
              <th className="w-[12%] px-3 py-3 2xl:px-5">Brand</th>
              <th className="w-[11%] px-3 py-3 2xl:px-5">Price</th>
              <th className="w-[11%] px-3 py-3 2xl:px-5">Stock</th>
              <th className="w-[10%] px-3 py-3 2xl:px-5">Created</th>
              <th className="w-[16%] px-3 py-3 text-center 2xl:px-5">Action</th>
            </tr>
          </thead>
          <tbody>
            {products.length ? (
              products.map((product) => {
                const imageUrl = getProductImageUrl(product.images?.[0])
                const productUrl = getProductUrl(product)

                return (
                  <tr
                    className="border-t border-black/10 transition hover:bg-surface-muted"
                    key={product._id}
                  >
                    <td className="min-w-0 px-3 py-4 2xl:px-5">
                      <div className="flex min-w-0 items-center gap-3">
                        <Link
                          aria-label={`View ${product.name}`}
                          className="grid h-12 w-12 shrink-0 place-items-center overflow-hidden border border-black/10 bg-surface-muted text-muted transition hover:border-ink"
                          to={productUrl}
                        >
                          {imageUrl ? (
                            <img
                              alt=""
                              className="h-full w-full object-cover"
                              src={imageUrl}
                            />
                          ) : (
                            <ImageOff className="h-5 w-5" />
                          )}
                        </Link>
                        <div className="min-w-0 flex-1">
                          <Link
                            className="block truncate font-bold text-ink hover:text-clay-deep hover:underline"
                            title={product.name}
                            to={productUrl}
                          >
                            {product.name}
                          </Link>
                          <span className="mt-1 inline-flex max-w-full truncate bg-clay-paper px-2 py-1 text-xs font-bold text-clay-deep">
                            {getCategoryName(product.category)}
                          </span>
                        </div>
                      </div>
                    </td>
                    <td
                      className="truncate px-3 py-4 text-xs font-semibold text-muted 2xl:px-5"
                      title={product.brand || 'Artisane'}
                    >
                      {product.brand || 'Artisane'}
                    </td>
                    <td className="truncate px-3 py-4 font-bold text-ink 2xl:px-5">
                      {formatCurrency(product.price)}
                    </td>
                    <td className="px-3 py-4 2xl:px-5">
                      {product.stock > 0 ? (
                        <span className="inline-flex min-w-8 justify-center border border-clay-deep/15 bg-surface-muted px-2 py-1 text-xs font-bold text-clay-deep">
                          {product.stock}
                        </span>
                      ) : (
                        <span className="inline-flex min-w-8 justify-center border border-clay/20 bg-clay-soft px-2 py-1 text-xs font-bold text-clay">
                          0
                        </span>
                      )}
                    </td>
                    <td className="truncate px-3 py-4 text-muted 2xl:px-5">
                      {formatDate(product.createdAt)}
                    </td>
                    <td className="px-3 py-4 text-center 2xl:px-5">
                      <div className="flex items-center justify-center gap-2">
                        <button
                          aria-label={`Edit ${product.name}`}
                          className="inline-flex h-9 w-9 items-center justify-center border border-black/10 bg-white text-xs font-bold text-ink transition hover:border-ink 2xl:w-auto 2xl:px-3"
                          onClick={() => onEdit(product)}
                          type="button"
                        >
                          <Pencil className="h-3.5 w-3.5" />
                          <span className="hidden 2xl:inline">Edit</span>
                        </button>
                        <button
                          aria-label={`Delete ${product.name}`}
                          className="inline-flex h-9 w-9 items-center justify-center border border-copper/25 bg-white text-xs font-bold text-clay transition hover:border-clay hover:bg-clay-soft 2xl:w-auto 2xl:px-3"
                          onClick={() => onDelete(product)}
                          type="button"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                          <span className="hidden 2xl:inline">Delete</span>
                        </button>
                      </div>
                    </td>
                  </tr>
                )
              })
            ) : (
              <tr>
                <td
                  className="px-5 py-12 text-center text-sm font-semibold text-muted"
                  colSpan={6}
                >
                  No products match your current search or category filter.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {totalProducts > 0 && (
        <div className="flex flex-col gap-2 border-t border-black/10 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs font-semibold text-muted">
            Showing{' '}
            <strong className="font-bold text-ink">{resultStart}</strong>{' '}
            to <strong className="font-bold text-ink">{resultEnd}</strong>{' '}
            of{' '}
            <strong className="font-bold text-ink">
              {totalProducts}
            </strong>{' '}
            products
          </p>
          <div className="flex gap-2">
            <button
              className="inline-flex h-8 w-8 items-center justify-center border border-black/10 transition hover:border-ink disabled:cursor-not-allowed disabled:opacity-45"
              disabled={safeCurrentPage <= 1}
              onClick={() => setCurrentPage((prev) => Math.max(1, prev - 1))}
              type="button"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              className="inline-flex h-8 w-8 items-center justify-center border border-black/10 transition hover:border-ink disabled:cursor-not-allowed disabled:opacity-45"
              disabled={safeCurrentPage >= totalPages}
              onClick={() =>
                setCurrentPage((prev) => Math.min(totalPages, prev + 1))
              }
              type="button"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default ProductRowsTable
