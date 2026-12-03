import type { Product } from '../features/products/productApi'

function optimizeCloudinaryUrl(url: string, width?: number) {
  if (!url.includes('res.cloudinary.com') || !url.includes('/upload/')) {
    return url
  }

  const [, afterUpload] = url.split('/upload/')
  if (!afterUpload || afterUpload.includes('f_auto') || afterUpload.includes('q_auto')) {
    return url
  }

  const transforms = width ? `f_auto,q_auto,w_${width},c_limit` : 'f_auto,q_auto'
  return url.replace('/upload/', `/upload/${transforms}/`)
}

export function getAssetUrl(value?: string, width?: number) {
  if (!value) {
    return undefined
  }

  if (value.startsWith('http://') || value.startsWith('https://')) {
    return optimizeCloudinaryUrl(value, width)
  }

  const baseUrl = import.meta.env.VITE_API_BASE_URL?.replace('/api/v1', '')

  return baseUrl ? `${baseUrl}${value}` : value
}

export function getCategoryName(category?: Product['category'] | null) {
  return typeof category === 'string' || !category
    ? 'Studio goods'
    : category.name
}

export function getProductCategoryId(product?: Product | null) {
  if (!product) {
    return undefined
  }

  return typeof product.category === 'string'
    ? product.category
    : product.category._id
}

export function getProductCategoryName(product?: Product | null) {
  return product ? getCategoryName(product.category) : 'Studio goods'
}

export function getCategoryProductsUrl(
  category?: { _id?: string; slug?: string } | string | null,
) {
  const categoryValue =
    typeof category === 'string' ? category : category?.slug || category?._id

  return categoryValue
    ? `/products?category=${encodeURIComponent(categoryValue)}`
    : '/products'
}

export function getProductCategoryUrl(product?: Product | null) {
  if (!product) {
    return '/products'
  }

  return getCategoryProductsUrl(product.category)
}

export function formatPrice(value?: number | null) {
  const safeValue = typeof value === 'number' && !isNaN(value) ? value : 0
  return `$${safeValue.toFixed(safeValue % 1 === 0 ? 0 : 2)}`
}

export function getProductImage(product?: Product, width = 600) {
  return getAssetUrl(product?.images?.[0], width)
}

export function getProductBadge(product: Product) {
  if (product.stock <= 0) {
    return 'Sold out'
  }

  if (product.stock <= 5) {
    return 'Low stock'
  }

  if (
    /kit/i.test(product.name) ||
    /kit/i.test(getCategoryName(product.category))
  ) {
    return 'Kit'
  }

  return 'New'
}

export function getProductUrl(product: Partial<Product> & { _id: string }) {
  return product.slug
    ? `/products/${encodeURIComponent(product.slug)}`
    : '/products'
}
