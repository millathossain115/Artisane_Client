import type { Dispatch, SetStateAction } from 'react'
import { Link } from 'react-router-dom'
import { Download } from 'lucide-react'

import type { ViewMode } from '../../../../components/layout/ViewModeToggle'

import type { Order } from '../../../../features/orders/orderApi'
import { downloadOrderInvoice } from '../../../../utils/invoicePdf'
import {
  formatCourierProvider,
  formatOrderDate,
  formatOrderId,
  formatOrderStatus,
  getOrderCustomer,
  getOrderCustomerEmail,
  getOrderPrimaryItem,
} from '../../../../utils/orderDisplay'
import { formatPrice } from '../../../../utils/productDisplay'
import type { ConfirmTarget } from '../orderAdminUtils'
import OrderActionMenu from './OrderActionMenu'

type OrdersMobileListProps = {
  getDetailUrl: (order: Order) => string
  orders: Order[]
  setConfirmTarget: Dispatch<SetStateAction<ConfirmTarget | null>>
  viewMode?: ViewMode
}

function OrdersMobileList({
  getDetailUrl,
  orders,
  setConfirmTarget,
  viewMode = 'table',
}: OrdersMobileListProps) {
  return (
    <div
      className={
        viewMode === 'card'
          ? 'grid gap-3 p-4 md:grid-cols-2 2xl:grid-cols-3'
          : 'grid gap-3 p-4 lg:hidden'
      }
    >
      {orders.map((order) => (
        <article className="border border-black/10 bg-white p-4" key={order._id}>
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <Link
                className="font-bold text-clay-deep hover:underline"
                to={getDetailUrl(order)}
              >
                {formatOrderId(order._id)}
              </Link>
              <p className="mt-1 text-xs font-semibold text-muted">
                {formatOrderDate(order.createdAt)}
              </p>
            </div>
            <OrderActionMenu
              detailUrl={getDetailUrl(order)}
              order={order}
              setConfirmTarget={setConfirmTarget}
            />
          </div>

          <div className="mt-3 grid gap-2">
            <div className="min-w-0">
              <p className="text-xs font-bold uppercase tracking-wider text-muted-light">
                Customer
              </p>
              <p className="mt-1 truncate text-sm font-bold">
                {getOrderCustomer(order)}
              </p>
              <p className="mt-0.5 truncate text-xs text-muted">
                {getOrderCustomerEmail(order) || order.contactPhone}
              </p>
            </div>

            <Link
              className="line-clamp-2 text-sm font-semibold text-ink-soft hover:text-ink hover:underline"
              to={getDetailUrl(order)}
            >
              {getOrderPrimaryItem(order)}
            </Link>
          </div>

          <div className="mt-3 flex flex-wrap gap-2">
            <span className="bg-clay-paper px-2 py-1 text-xs font-bold text-clay-deep">
              Order: {formatOrderStatus(order.orderStatus)}
            </span>
            <span className="bg-success-soft px-2 py-1 text-xs font-bold text-success">
              Payment: {formatOrderStatus(order.paymentStatus)}
            </span>
            <span className="bg-surface-muted px-2 py-1 text-xs font-bold text-ink">
              {formatPrice(order.totalPrice ?? 0)}
            </span>
          </div>

          <div className="mt-3 flex items-center justify-between gap-3 border-t border-black/10 pt-3">
            <div className="min-w-0">
              {order.courierProvider || order.trackingCode ? (
                <>
                  <p className="truncate text-xs font-bold text-info">
                    {formatCourierProvider(order.courierProvider)}
                  </p>
                  <p className="mt-0.5 truncate text-xs text-muted">
                    {order.trackingCode || 'Tracking pending'}
                  </p>
                </>
              ) : (
                <p className="text-xs font-bold text-muted">
                  Shipment not created
                </p>
              )}
            </div>
            <button
              aria-label={`Download invoice for ${formatOrderId(order._id)}`}
              className="grid h-9 w-9 shrink-0 place-items-center border border-black/10 bg-white text-ink transition hover:border-ink hover:bg-surface-muted"
              onClick={() => downloadOrderInvoice(order)}
              type="button"
            >
              <Download className="h-4 w-4" />
            </button>
          </div>
        </article>
      ))}
    </div>
  )
}

export default OrdersMobileList
