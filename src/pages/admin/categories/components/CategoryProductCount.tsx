import { useGetProductsQuery } from '../../../../features/products/productApi'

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
      <span
        className="inline-flex min-h-8 min-w-10 items-center justify-center bg-surface-muted px-3 text-xs font-bold text-muted"
        title="Products loading"
      >
        ...
      </span>
    )
  }

  if (isError) {
    return (
      <span
        className="inline-flex min-h-8 min-w-10 items-center justify-center bg-clay-soft px-3 text-xs font-bold text-clay"
        title="Product count failed"
      >
        -
      </span>
    )
  }

  return (
    <span
      className="inline-flex min-h-8 min-w-10 items-center justify-center border border-clay-deep/15 bg-surface-muted px-3 text-xs font-bold text-clay-deep"
      title={`${productCount} ${productCount === 1 ? 'product' : 'products'}`}
    >
      {productCount}
    </span>
  )
}

export default CategoryProductCount
