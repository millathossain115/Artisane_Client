import { useState, type Dispatch, type SetStateAction } from 'react'
import { Package } from 'lucide-react'

import type { ViewMode } from '../../../../components/layout/ViewModeToggle'

import {
  EmptyState,
  ErrorState,
  SkeletonTable,
} from '../../../../components/loaders'
import type {
  Order,
  OrderListMeta,
  OrderStatus,
  PaymentStatus,
} from '../../../../features/orders/orderApi'
import type { ConfirmTarget } from '../orderAdminUtils'
import { getAdminOrderRouteRef } from '../orderRouteState'
import OrdersDesktopTable from './OrdersDesktopTable'
import OrdersMobileList from './OrdersMobileList'
import OrdersTableHeaderFilters from './OrdersTableHeaderFilters'
import OrdersTablePagination from './OrdersTablePagination'

type OrdersTableSectionProps = {
  isError: boolean
  isLoading: boolean
  meta?: OrderListMeta
  onResetFilters: () => void
  orders: Order[]
  orderStatusFilter: 'all' | OrderStatus
  page: number
  paymentStatusFilter: 'all' | PaymentStatus
  searchTerm: string
  setConfirmTarget: Dispatch<SetStateAction<ConfirmTarget | null>>
  setOrderStatusFilter: Dispatch<SetStateAction<'all' | OrderStatus>>
  setPage: Dispatch<SetStateAction<number>>
  setPaymentStatusFilter: Dispatch<SetStateAction<'all' | PaymentStatus>>
  setSearchTerm: Dispatch<SetStateAction<string>>
  visibleOrders: Order[]
}

function OrdersTableSection({
  isError,
  isLoading,
  meta,
  onResetFilters,
  orders,
  orderStatusFilter,
  page,
  paymentStatusFilter,
  searchTerm,
  setConfirmTarget,
  setOrderStatusFilter,
  setPage,
  setPaymentStatusFilter,
  setSearchTerm,
  visibleOrders,
}: OrdersTableSectionProps) {
  const [viewMode, setViewMode] = useState<ViewMode>('table')

  function getAdminOrderDetailUrl(order: Order) {
    return `/dashboard/admin/orders/${getAdminOrderRouteRef(order)}`
  }

  return (
    <section className="border border-black/10 bg-white">
      <OrdersTableHeaderFilters
        meta={meta}
        onResetFilters={onResetFilters}
        onViewModeChange={setViewMode}
        orders={orders}
        orderStatusFilter={orderStatusFilter}
        paymentStatusFilter={paymentStatusFilter}
        searchTerm={searchTerm}
        setOrderStatusFilter={setOrderStatusFilter}
        setPaymentStatusFilter={setPaymentStatusFilter}
        setSearchTerm={setSearchTerm}
        viewMode={viewMode}
      />

      {isError ? (
        <div className="border-b border-copper/30 bg-clay-soft px-5 py-3 text-sm font-bold text-clay">
          Failed to load orders.
        </div>
      ) : null}

      {isError ? (
        <ErrorState
          title="Could not load admin orders"
          message="An error occurred while communicating with orders database."
          onRetry={() => window.location.reload()}
          className="mx-5"
        />
      ) : null}

      {isLoading ? (
        <div className="p-5">
          <SkeletonTable rows={6} cols={8} />
        </div>
      ) : !visibleOrders.length ? (
        <EmptyState
          title="No orders found"
          message="No customer orders match the current search query or filter parameters."
          icon={<Package className="h-7 w-7" />}
          action={
            <button
              onClick={onResetFilters}
              type="button"
              className="btn-secondary"
            >
              Reset Filters
            </button>
          }
        />
      ) : (
        <>
          <OrdersMobileList
            getDetailUrl={getAdminOrderDetailUrl}
            orders={visibleOrders}
            setConfirmTarget={setConfirmTarget}
            viewMode={viewMode}
          />
          <OrdersDesktopTable
            getDetailUrl={getAdminOrderDetailUrl}
            orders={visibleOrders}
            setConfirmTarget={setConfirmTarget}
            viewMode={viewMode}
          />
        </>
      )}

      <OrdersTablePagination meta={meta} page={page} setPage={setPage} />
    </section>
  )
}

export default OrdersTableSection
