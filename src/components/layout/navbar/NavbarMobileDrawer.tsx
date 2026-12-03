import { ChevronRight, LogIn, LogOut, UserPlus, X } from 'lucide-react'
import { Link, useLocation, useNavigate } from 'react-router-dom'

import {
  clearAuthSession,
  getStoredUser,
  isAdminRole,
} from '../../../features/auth/authApi'
import { syncCartForCurrentUser } from '../../../features/cart/cartSlice'
import { adminNavItems } from '../../../pages/admin/adminNavItems'
import { userNavItems } from '../../../pages/dashboard/user-dashboard/userNavItems'
import { useAppDispatch } from '../../../redux/hooks'
import {
  prefetchCategoriesPage,
  prefetchProductsPage,
} from '../../../utils/routePrefetch'

type NavbarMobileDrawerProps = {
  isOpen: boolean
  onClose: () => void
}

function NavbarMobileDrawer({ isOpen, onClose }: NavbarMobileDrawerProps) {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const dispatch = useAppDispatch()
  const user = getStoredUser()
  const isAdmin = isAdminRole(user?.role)

  function handleLogout() {
    clearAuthSession()
    dispatch(syncCartForCurrentUser())
    onClose()
    navigate('/login')
  }

  if (!isOpen) {
    return null
  }

  return (
    <div className="fixed inset-0 z-[120] lg:hidden" role="presentation">
      <button
        aria-label="Close menu"
        className="absolute inset-0 bg-ink/50"
        onClick={onClose}
        type="button"
      />

      <aside
        aria-label="Mobile menu"
        id="mobile-navigation"
        className="relative flex h-full w-[min(22rem,calc(100vw-2.5rem))] flex-col bg-surface-muted shadow-[18px_0_44px_rgba(24,21,18,0.2)]"
      >
        <div className="flex items-center justify-between border-b border-black/10 px-4 py-4">
          <Link className="flex items-center gap-3" onClick={onClose} to="/">
            <span className="grid h-10 w-10 place-items-center bg-ink text-base font-bold text-white">
              A
            </span>
            <span className="font-display text-2xl font-bold">Artisane</span>
          </Link>
          <button
            aria-label="Close menu"
            className="grid h-10 w-10 place-items-center border border-black/10 bg-white text-ink"
            onClick={onClose}
            type="button"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="dashboard-sidebar-scroll flex-1 overflow-y-auto px-4 py-5">
          <nav className="grid gap-2">
            {isAdmin ? (
              <Link
                className="flex min-h-11 items-center justify-between border border-black/10 bg-white px-4 text-sm font-bold"
                onClick={onClose}
                to="/"
              >
                View store
                <ChevronRight className="h-4 w-4" />
              </Link>
            ) : null}
            <Link
              className="flex min-h-11 items-center justify-between border border-black/10 bg-white px-4 text-sm font-bold"
              onClick={onClose}
              onFocus={prefetchProductsPage}
              onMouseEnter={prefetchProductsPage}
              to="/products"
            >
              All products
              <ChevronRight className="h-4 w-4" />
            </Link>
            <Link
              className="flex min-h-11 items-center justify-between border border-black/10 bg-white px-4 text-sm font-bold"
              onClick={onClose}
              onFocus={prefetchCategoriesPage}
              onMouseEnter={prefetchCategoriesPage}
              to="/categories"
            >
              All categories
              <ChevronRight className="h-4 w-4" />
            </Link>
          </nav>

          <section className="mt-6">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-clay-deep">
              {user ? 'Account' : 'Get started'}
            </p>
            <nav className="mt-3 grid gap-1.5" aria-label="Mobile account links">
              {!user ? (
                <>
                  <Link
                    className="flex min-h-11 items-center justify-between border border-black/10 bg-white px-4 text-sm font-bold"
                    onClick={onClose}
                    to="/login"
                  >
                    <span className="inline-flex items-center gap-2.5">
                      <LogIn className="h-4 w-4 text-clay-deep" />
                      Sign in
                    </span>
                    <ChevronRight className="h-4 w-4" />
                  </Link>
                  <Link
                    className="flex min-h-11 items-center justify-between border border-black/10 bg-white px-4 text-sm font-bold"
                    onClick={onClose}
                    to="/register"
                  >
                    <span className="inline-flex items-center gap-2.5">
                      <UserPlus className="h-4 w-4 text-clay-deep" />
                      Create account
                    </span>
                    <ChevronRight className="h-4 w-4" />
                  </Link>
                </>
              ) : isAdmin ? (
                <>
                  {adminNavItems
                    .flatMap((entry) => ('items' in entry ? entry.items : [entry]))
                    .filter(
                      (item): item is Extract<typeof item, { to: string }> =>
                        'to' in item &&
                        (!item.requiredRole || item.requiredRole === user?.role),
                    )
                    .map((item) => {
                      const Icon = item.icon
                      const isActive = pathname === item.to
                      return (
                        <Link
                          className={`flex min-h-11 items-center justify-between border px-4 text-sm font-bold transition ${
                            isActive
                              ? 'border-ink bg-ink text-white'
                              : 'border-black/10 bg-white text-ink hover:border-ink'
                          }`}
                          key={item.to}
                          onClick={onClose}
                          to={item.to}
                        >
                          <span className="inline-flex items-center gap-2.5">
                            <Icon className="h-4 w-4" />
                            {item.label}
                          </span>
                          <ChevronRight className="h-4 w-4 opacity-60" />
                        </Link>
                      )
                    })}
                  <button
                    className="flex min-h-11 items-center justify-between border border-black/10 bg-white px-4 text-left text-sm font-bold text-clay transition hover:border-clay"
                    onClick={handleLogout}
                    type="button"
                  >
                    <span className="inline-flex items-center gap-2.5">
                      <LogOut className="h-4 w-4" />
                      Logout
                    </span>
                  </button>
                </>
              ) : (
                userNavItems.map((item) => {
                  const Icon = item.icon
                  if (item.action === 'logout') {
                    return (
                      <button
                        className="flex min-h-11 items-center justify-between border border-black/10 bg-white px-4 text-left text-sm font-bold text-clay transition hover:border-clay"
                        key={item.label}
                        onClick={handleLogout}
                        type="button"
                      >
                        <span className="inline-flex items-center gap-2.5">
                          <Icon className="h-4 w-4" />
                          {item.label}
                        </span>
                      </button>
                    )
                  }
                  const isActive = pathname === item.to
                  return (
                    <Link
                      className={`flex min-h-11 items-center justify-between border px-4 text-sm font-bold transition ${
                        isActive
                          ? 'border-ink bg-ink text-white'
                          : 'border-black/10 bg-white text-ink hover:border-ink'
                      }`}
                      key={item.to}
                      onClick={onClose}
                      to={item.to}
                    >
                      <span className="inline-flex items-center gap-2.5">
                        <Icon className="h-4 w-4" />
                        {item.label}
                      </span>
                      <ChevronRight className="h-4 w-4 opacity-60" />
                    </Link>
                  )
                })
              )}
            </nav>
          </section>
        </div>
      </aside>
    </div>
  )
}

export default NavbarMobileDrawer
