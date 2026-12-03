let productsPrefetched = false
let productDetailsPrefetched = false
let categoriesPrefetched = false

export function prefetchProductsPage() {
  if (productsPrefetched) return
  productsPrefetched = true
  void import('../pages/Products')
}

export function prefetchProductDetailsPage() {
  if (productDetailsPrefetched) return
  productDetailsPrefetched = true
  void import('../pages/ProductDetails')
}

export function prefetchCategoriesPage() {
  if (categoriesPrefetched) return
  categoriesPrefetched = true
  void import('../pages/Categories')
}
