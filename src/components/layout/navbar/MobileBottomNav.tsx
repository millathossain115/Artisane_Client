import {
  BarChart3,
  Boxes,
  CircleUserRound,
  ClipboardList,
  Heart,
  Home,
  LayoutDashboard,
  Menu,
  ShoppingBag,
} from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'

import { getStoredUser, isAdminRole } from '../../../features/auth/authApi'
import { prefetchProductsPage } from '../../../utils/routePrefetch'

type MobileBottomNavProps = {
  isMenuOpen: boolean
  onOpenMenu: () => void
}

function MobileBottomNav({ isMenuOpen, onOpenMenu }: MobileBottomNavProps) {
  const { pathname } = useLocation()
  const user = getStoredUser()
  const isAdmin = isAdminRole(user?.role)

  const items = isAdmin
    ? [
        {
          active: pathname === '/dashboard',
          icon: LayoutDashboard,
          label: 'Overview',
          to: '/dashboard',
        },
        {
          active: pathname.startsWith('/dashboard/admin/orders'),
          icon: ClipboardList,
          label: 'Orders',
          to: '/dashboard/admin/orders',
        },
        {
          active: pathname.startsWith('/dashboard/products'),
          icon: Boxes,
          label: 'Products',
          to: '/dashboard/products',
        },
        {
          active: pathname === '/dashboard/admin/analytics',
          icon: BarChart3,
          label: 'Analytics',
          to: '/dashboard/admin/analytics',
        },
      ]
    : [
        {
          active: pathname === '/',
          icon: Home,
          label: 'Home',
          to: '/',
        },
        {
          active: pathname.startsWith('/products'),
          icon: ShoppingBag,
          label: 'Shop',
          onPrefetch: prefetchProductsPage,
          to: '/products',
        },
        {
          active: pathname === '/dashboard/wishlist',
          icon: Heart,
          label: 'Wishlist',
          to: user ? '/dashboard/wishlist' : '/login',
        },
        {
          active:
            (pathname.startsWith('/dashboard') &&
              pathname !== '/dashboard/wishlist') ||
            pathname === '/login',
          icon: CircleUserRound,
          label: user ? 'Account' : 'Sign in',
          to: user ? '/dashboard' : '/login',
        },
      ]

  return (
    <nav
      aria-label="Mobile navigation"
      className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-5 border-t border-black/10 bg-white/95 pb-[env(safe-area-inset-bottom)] shadow-[0_-8px_24px_rgba(24,21,18,0.08)] backdrop-blur lg:hidden"
    >
      {items.map((item) => {
        const Icon = item.icon
        return (
          <Link
            className={`flex min-h-14 flex-col items-center justify-center gap-1 border-t-2 px-1 text-[11px] font-bold transition ${
              item.active
                ? 'border-clay-deep text-clay-deep'
                : 'border-transparent text-muted hover:text-ink'
            }`}
            key={item.label}
            onFocus={item.onPrefetch}
            onMouseEnter={item.onPrefetch}
            to={item.to}
          >
            <Icon className="h-4 w-4" />
            <span className="truncate">{item.label}</span>
          </Link>
        )
      })}
      <button
        aria-controls="mobile-navigation"
        aria-expanded={isMenuOpen}
        aria-label="Open menu"
        className={`flex min-h-14 flex-col items-center justify-center gap-1 border-t-2 px-1 text-[11px] font-bold transition ${
          isMenuOpen
            ? 'border-clay-deep text-clay-deep'
            : 'border-transparent text-muted hover:text-ink'
        }`}
        onClick={onOpenMenu}
        type="button"
      >
        <Menu className="h-4 w-4" />
        <span>Menu</span>
      </button>
    </nav>
  )
}

export default MobileBottomNav
