import type { FormEvent } from 'react'
import { useState } from 'react'
import { Eye, EyeOff, LockKeyhole, Mail, ShieldCheck } from 'lucide-react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { toast } from 'sonner'

import artistImage from '../../assets/home-banners/artist-optimized.webp'
import Footer from '../../components/layout/Footer'
import Navbar from '../../components/layout/Navbar'
import {
  login,
  loginWithGoogle,
  isAdminRole,
  saveAuthSession,
  type AuthData,
} from '../../features/auth/authApi'
import {
  addToCart,
  syncCartForCurrentUser,
  type CartItem,
} from '../../features/cart/cartSlice'
import { useAppDispatch } from '../../redux/hooks'
import GoogleAuthButton from './GoogleAuthButton'

const demoAccounts = [
  {
    email: 'userdemo111@gmail.com',
    label: 'Login as user',
    password: 'user111',
  },
  {
    email: 'admindemo111@gmail.com',
    label: 'Login as admin',
    password: 'admin111',
  },
]

type LoginLocationState = {
  buyNowItem?: CartItem
  from?: {
    pathname?: string
  }
}

function Login() {
  const navigate = useNavigate()
  const location = useLocation()
  const dispatch = useAppDispatch()
  const locationState = location.state as LoginLocationState | undefined
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [status, setStatus] = useState('')
  const [error, setError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  function handleLoginSuccess(authData: AuthData, message: string) {
    saveAuthSession(authData)
    dispatch(syncCartForCurrentUser())
    const isAdmin = isAdminRole(authData.user.role)

    if (!isAdmin && locationState?.buyNowItem) {
      dispatch(addToCart(locationState.buyNowItem))
    }
    setStatus(message)

    window.setTimeout(() => {
      const redirectPath =
        locationState?.from?.pathname &&
        locationState.from.pathname !== '/login'
          ? locationState.from.pathname
          : '/'

      navigate(isAdmin ? '/dashboard' : redirectPath, {
        replace: true,
      })
    }, 500)
  }

  async function loginWithCredentials(credentials: {
    email: string
    password: string
  }) {
    setStatus('')
    setError('')
    setIsSubmitting(true)

    try {
      const response = await login({
        ...credentials,
        email: credentials.email.trim().toLowerCase(),
      })

      if (!response.data) {
        throw new Error('Login succeeded but no auth data was returned.')
      }

      handleLoginSuccess(response.data, response.message)
    } catch (caughtError) {
      const msg =
        caughtError instanceof Error
          ? caughtError.message
          : 'Unable to login right now.'
      setError(msg)
      toast.error(msg)
    } finally {
      setIsSubmitting(false)
    }
  }

  async function handleGoogleCredential(credential: string) {
    setStatus('')
    setError('')
    setIsSubmitting(true)

    try {
      const response = await loginWithGoogle({ credential })

      if (!response.data) {
        throw new Error('Google login succeeded but no auth data was returned.')
      }

      handleLoginSuccess(response.data, response.message)
    } catch (caughtError) {
      const msg =
        caughtError instanceof Error
          ? caughtError.message
          : 'Unable to login with Google right now.'
      setError(msg)
      toast.error(msg)
    } finally {
      setIsSubmitting(false)
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    await loginWithCredentials({ email, password })
  }

  async function handleDemoLogin(credentials: {
    email: string
    password: string
  }) {
    setEmail(credentials.email)
    setPassword(credentials.password)
    await loginWithCredentials(credentials)
  }

  return (
    <div className="min-h-screen bg-canvas text-ink">
      <Navbar />

      <main>
        <section className="w-full pb-6 lg:pb-14">
          <div className="grid overflow-hidden border-b border-black/10 bg-white lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1fr)] lg:border lg:shadow-[0_18px_45px_rgba(24,21,18,0.08)]">
            <aside className="relative hidden overflow-hidden bg-ink text-white lg:block lg:min-h-[42rem]">
              <img
                alt="Artist studio with handmade work"
                className="absolute inset-0 h-full w-full object-cover opacity-70 transition duration-700 hover:scale-[1.02]"
                src={artistImage}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/88 via-ink/36 to-ink/8" />
              <div className="relative flex h-full flex-col justify-end lg:min-h-[42rem] lg:p-10">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-peach">
                  Welcome back
                </p>
                <h1 className="mt-3 max-w-md font-display text-5xl font-bold leading-tight">
                  Login to your Artisane account.
                </h1>
                <p className="mt-4 max-w-md text-sm leading-6 text-white/78">
                  Track orders, save favorites, and checkout faster with your
                  saved account details.
                </p>
              </div>
            </aside>

            <section className="flex items-center bg-white">
              <div className="mx-auto w-full max-w-lg px-4 py-6 sm:p-8 lg:p-10">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.14em] text-clay-deep sm:text-sm sm:normal-case sm:tracking-normal">
                    Account access
                  </p>
                  <h1 className="mt-1 text-2xl font-bold sm:text-3xl">Login</h1>
                  <p className="mt-1 text-sm leading-6 text-muted sm:mt-2">
                    Use your Artisane account to manage orders and saved pieces.
                  </p>
                </div>

              <form className="mt-4 space-y-3.5 sm:mt-5 sm:space-y-4" onSubmit={handleSubmit}>
                <div className="grid gap-2 border border-black/10 bg-surface-muted p-2.5 sm:gap-3 sm:p-3">
                  <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-clay-deep sm:text-xs">
                    Development login
                  </p>
                  <div className="grid grid-cols-2 gap-2">
                    {demoAccounts.map((account) => (
                      <button
                        className="min-h-9 border border-black/10 bg-white px-2.5 text-xs font-bold transition hover:border-ink disabled:cursor-not-allowed disabled:opacity-60 sm:min-h-10 sm:px-3"
                        disabled={isSubmitting}
                        key={account.email}
                        onClick={() => handleDemoLogin(account)}
                        type="button"
                      >
                        {account.label}
                      </button>
                    ))}
                  </div>
                </div>

                <label className="block" htmlFor="login-email">
                    <span className="text-xs font-bold uppercase tracking-[0.14em] text-muted">
                      Email address
                    </span>
                    <span className="mt-1.5 flex min-h-11 items-center gap-3 border border-black/10 bg-white px-3 transition focus-within:border-ink sm:mt-2 sm:min-h-12">
                      <Mail className="h-4 w-4 shrink-0 text-clay-deep" />
                      <input
                        autoComplete="username"
                        className="w-full min-w-0 bg-transparent text-base font-medium outline-none placeholder:text-muted-light sm:text-sm"
                        enterKeyHint="next"
                        id="login-email"
                        name="email"
                        onChange={(event) => setEmail(event.target.value)}
                        placeholder="you@example.com"
                        required
                        spellCheck={false}
                        type="email"
                        value={email}
                      />
                    </span>
                  </label>

                  <label className="block" htmlFor="login-password">
                    <span className="text-xs font-bold uppercase tracking-[0.14em] text-muted">
                      Password
                    </span>
                    <span className="mt-1.5 flex min-h-11 items-center gap-3 border border-black/10 bg-white px-3 transition focus-within:border-ink sm:mt-2 sm:min-h-12">
                      <LockKeyhole className="h-4 w-4 shrink-0 text-clay-deep" />
                      <input
                        autoComplete="current-password"
                        className="w-full min-w-0 bg-transparent text-base font-medium outline-none placeholder:text-muted-light sm:text-sm"
                        enterKeyHint="done"
                        id="login-password"
                        minLength={6}
                        name="password"
                        onChange={(event) => setPassword(event.target.value)}
                        placeholder="Enter password"
                        required
                        type={showPassword ? 'text' : 'password'}
                        value={password}
                      />
                      <button
                        aria-label={
                          showPassword ? 'Hide password' : 'Show password'
                        }
                        aria-pressed={showPassword}
                        className="-mr-1.5 flex h-9 w-9 shrink-0 items-center justify-center text-muted transition hover:text-ink"
                        onClick={() => setShowPassword((current) => !current)}
                        type="button"
                      >
                        {showPassword ? (
                          <EyeOff className="h-4 w-4" />
                        ) : (
                          <Eye className="h-4 w-4" />
                        )}
                      </button>
                    </span>
                  </label>

                  <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
                    <label className="inline-flex min-h-9 items-center gap-2 font-semibold text-muted">
                      <input
                        className="h-4 w-4 shrink-0 accent-ink"
                        type="checkbox"
                      />
                      Remember me
                    </label>
                    <Link
                      className="inline-flex min-h-9 items-center font-bold text-clay-deep transition hover:text-ink"
                      to="/forgot-password"
                    >
                      Forgot password?
                    </Link>
                  </div>

                  <div className="grid gap-3 pt-1">
                    <div className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.16em] text-muted-light">
                      <span className="h-px flex-1 bg-black/10" />
                      or
                      <span className="h-px flex-1 bg-black/10" />
                    </div>
                    <GoogleAuthButton
                      disabled={isSubmitting}
                      onCredential={handleGoogleCredential}
                    />
                  </div>

                  {error ? (
                    <p className="border border-danger/20 bg-danger-soft px-3 py-2 text-xs font-semibold text-danger">
                      {error}
                    </p>
                  ) : null}

                  {status ? (
                    <p className="border border-success/20 bg-success-soft px-3 py-2 text-xs font-semibold text-success">
                      {status}
                    </p>
                  ) : null}

                  <button
                    className="flex min-h-12 w-full items-center justify-center gap-2 bg-ink px-5 text-sm font-bold text-white transition hover:bg-clay-deep disabled:pointer-events-none disabled:opacity-60"
                    disabled={isSubmitting}
                    type="submit"
                  >
                    {isSubmitting ? 'Logging in...' : 'Login'}
                    <ShieldCheck className="h-4 w-4" />
                  </button>
                </form>

                <p className="mt-5 text-center text-sm font-medium text-muted">
                  New to Artisane?{' '}
                  <Link
                    className="font-bold text-ink transition hover:text-clay-deep"
                    to="/register"
                  >
                    Create an account
                  </Link>
                </p>
              </div>
            </section>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}

export default Login
