import { useMemo, useState } from 'react'
import { toast } from 'sonner'

import DashboardLayout from '../../../components/layout/DashboardLayout'
import { addToCart, createCartItem } from '../../../features/cart/cartSlice'
import type { Product } from '../../../features/products/productApi'
import {
  getWishlistProduct,
  useClearMyWishlistMutation,
  useDeleteWishlistItemMutation,
  useGetMyWishlistQuery,
} from '../../../features/wishlists/wishlistApi'
import { useAppDispatch } from '../../../redux/hooks'
import { userNavItems } from './userNavItems'
import WishlistSection from './components/WishlistSection'
import { getApiErrorMessage } from './wishlistUtils'

function WishlistPage() {
  const dispatch = useAppDispatch()
  const [page, setPage] = useState(1)
  const [removingId, setRemovingId] = useState('')
  const [isClearConfirmOpen, setIsClearConfirmOpen] = useState(false)
  const [selectedWishlistIds, setSelectedWishlistIds] = useState<string[]>([])
  const [wishlistQuantities, setWishlistQuantities] = useState<
    Record<string, number>
  >({})
  const {
    data: wishlistList,
    isError,
    isLoading,
  } = useGetMyWishlistQuery({
    limit: 10,
    page,
  })
  const [deleteWishlistItem] = useDeleteWishlistItemMutation()
  const [clearMyWishlist, { isLoading: isClearing }] =
    useClearMyWishlistMutation()

  const wishlistItems = useMemo(() => wishlistList?.data ?? [], [wishlistList])
  const meta = wishlistList?.meta
  const visibleWishlistIds = useMemo(
    () => new Set(wishlistItems.map((item) => item._id)),
    [wishlistItems],
  )
  const visibleSelectedWishlistIds = selectedWishlistIds.filter((id) =>
    visibleWishlistIds.has(id),
  )
  const selectableWishlistIds = wishlistItems
    .filter((item) => {
      const product = getWishlistProduct(item)

      return product && product.stock > 0
    })
    .map((item) => item._id)
  const selectedWishlistCount = visibleSelectedWishlistIds.length
  const areAllWishlistItemsSelected =
    selectableWishlistIds.length > 0 &&
    selectableWishlistIds.every((id) => visibleSelectedWishlistIds.includes(id))

  function getWishlistQuantity(id: string, product: Product) {
    return Math.min(Math.max(1, wishlistQuantities[id] ?? 1), product.stock)
  }

  function getSelectedCartProducts() {
    return wishlistItems.reduce<{ product: Product; quantity: number }[]>(
      (products, item) => {
        const product = getWishlistProduct(item)

        if (
          product &&
          product.stock > 0 &&
          visibleSelectedWishlistIds.includes(item._id)
        ) {
          products.push({
            product,
            quantity: getWishlistQuantity(item._id, product),
          })
        }

        return products
      },
      [],
    )
  }

  function handleToggleWishlistSelection(id: string) {
    setSelectedWishlistIds((currentIds) =>
      currentIds.includes(id)
        ? currentIds.filter((currentId) => currentId !== id)
        : [...currentIds, id],
    )
  }

  function handleToggleAllWishlistItems() {
    setSelectedWishlistIds((currentIds) => {
      if (areAllWishlistItemsSelected) {
        return currentIds.filter((id) => !selectableWishlistIds.includes(id))
      }

      return Array.from(new Set([...currentIds, ...selectableWishlistIds]))
    })
  }

  function handleUpdateWishlistQuantity(
    id: string,
    product: Product | undefined,
    quantity: number,
  ) {
    if (!product || product.stock <= 0) {
      return
    }

    setWishlistQuantities((currentQuantities) => ({
      ...currentQuantities,
      [id]: Math.min(Math.max(1, quantity), product.stock),
    }))
  }

  function handleAddProductToCart(product?: Product, quantity = 1) {
    if (!product) {
      return
    }

    dispatch(addToCart(createCartItem(product, quantity)))
  }

  function handleAddSelectedToCart() {
    const selectedProducts = getSelectedCartProducts()

    selectedProducts.forEach(({ product, quantity }) => {
      dispatch(addToCart(createCartItem(product, quantity)))
    })

    if (selectedProducts.length) {
      toast.success(
        `${selectedProducts.length} selected ${
          selectedProducts.length === 1 ? 'product' : 'products'
        } sent to cart.`,
      )
      setSelectedWishlistIds([])
    }
  }

  async function handleRemoveWishlistItem(id: string, productName?: string) {
    setRemovingId(id)

    try {
      await deleteWishlistItem(id).unwrap()
      toast.success(`${productName ?? 'Product'} removed from wishlist.`)
    } catch (error) {
      toast.error(getApiErrorMessage(error, 'Failed to remove wishlist item.'))
    } finally {
      setRemovingId('')
    }
  }

  function handleClearWishlist() {
    if (!wishlistItems.length) {
      return
    }
    setIsClearConfirmOpen(true)
  }

  async function confirmClearWishlist() {
    setIsClearConfirmOpen(false)
    try {
      await clearMyWishlist().unwrap()
      setPage(1)
      setSelectedWishlistIds([])
      toast.success('Wishlist cleared.')
    } catch (error) {
      toast.error(getApiErrorMessage(error, 'Failed to clear wishlist.'))
    }
  }

  return (
    <DashboardLayout
      actions={[{ label: 'Continue shopping', to: '/', variant: 'primary' }]}
      eyebrow="Saved items"
      helperText="Saved products stay here until you remove them or buy them."
      layoutVariant="customer"
      sidebarItems={userNavItems}
      subtitle="Review saved products, open product details, or remove items you no longer want to keep."
      title="Wishlist"
      workspaceLabel="Collector account"
    >
      <WishlistSection
        areAllWishlistItemsSelected={areAllWishlistItemsSelected}
        isClearing={isClearing}
        isError={isError}
        isLoading={isLoading}
        meta={meta}
        onAddProductToCart={handleAddProductToCart}
        onAddSelectedToCart={handleAddSelectedToCart}
        onClearWishlist={handleClearWishlist}
        onRemoveWishlistItem={handleRemoveWishlistItem}
        onToggleAllWishlistItems={handleToggleAllWishlistItems}
        onToggleWishlistSelection={handleToggleWishlistSelection}
        onUpdateWishlistQuantity={handleUpdateWishlistQuantity}
        page={page}
        removingId={removingId}
        selectableWishlistIds={selectableWishlistIds}
        selectedWishlistCount={selectedWishlistCount}
        selectedWishlistIds={selectedWishlistIds}
        setPage={setPage}
        wishlistQuantities={wishlistQuantities}
        wishlistItems={wishlistItems}
      />

      {isClearConfirmOpen ? (
        <div
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/60 p-4"
          role="dialog"
        >
          <div className="w-full max-w-sm border border-black/10 bg-white p-6 shadow-2xl">
            <h2 className="text-xl font-bold text-ink">Clear wishlist?</h2>
            <p className="mt-2 text-sm leading-6 text-muted">
              Remove all {wishlistItems.length} saved product(s) from your
              wishlist.
            </p>
            <div className="mt-6 flex justify-end gap-2">
              <button
                className="btn-secondary"
                disabled={isClearing}
                onClick={() => setIsClearConfirmOpen(false)}
                type="button"
              >
                Cancel
              </button>
              <button
                className="btn-primary bg-clay hover:bg-ink"
                disabled={isClearing}
                onClick={confirmClearWishlist}
                type="button"
              >
                {isClearing ? 'Clearing...' : 'Clear all'}
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </DashboardLayout>
  )
}

export default WishlistPage
