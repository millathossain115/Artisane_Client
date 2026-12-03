import type { FormEvent } from 'react'
import { useState } from 'react'
import { Eye, LockKeyhole, Mail, ShieldCheck } from 'lucide-react'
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
        <section className="w-full pb-10 lg:pb-14">
          <div className="grid overflow-hidden border border-black/10 bg-white shadow-[0_18px_45px_rgba(24,21,18,0.08)] lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1fr)]">
            <aside className="relative min-h-[20rem] overflow-hidden bg-ink text-white lg:min-h-[42rem]">
              <img
                alt="Artist studio with handmade work"
                className="absolute inset-0 h-full w-full object-cover opacity-70 transition duration-700 hover:scale-[1.02]"
                src={artistImage}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/88 via-ink/36 to-ink/8" />
              <div className="relative flex h-full min-h-[20rem] flex-col justify-end p-6 sm:p-8 lg:min-h-[42rem] lg:p-10">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-peach">
                  Welcome back
                </p>
                <h1 className="mt-3 max-w-md font-display text-4xl font-bold leading-tight sm:text-5xl">
                  Login to your Artisane account.
                </h1>
                <p className="mt-4 max-w-md text-sm leading-6 text-white/78">
                  Track orders, save favorites, and checkout faster with your
                  saved account details.
                </p>
              </div>
            </aside>

            <section className="flex items-center bg-white">
              <div className="mx-auto w-full max-w-lg p-5 sm:p-8 lg:p-10">
                <div>
                  <p className="text-sm font-bold text-clay-deep">
                    Account access
                  </p>
                  <h2 className="mt-1 text-3xl font-bold">Login</h2>
                  <p className="mt-2 text-sm leading-6 text-muted">
                    Use your Artisane account to manage orders and saved pieces.
                  </p>
                </div>

              <form className="mt-5 space-y-4" onSubmit={handleSubmit}>
                <div className="grid gap-3 border border-black/10 bg-surface-muted p-3">
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-clay-deep">
                    Development login
                  </p>
                  <div className="grid gap-2 sm:grid-cols-2">
                    {demoAccounts.map((account) => (
                      <button
                        className="min-h-10 border border-black/10 bg-white px-3 text-xs font-bold transition hover:border-ink disabled:cursor-not-allowed disabled:opacity-60"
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

                <label className="block">
                    <span className="text-xs font-bold uppercase tracking-[0.14em] text-muted">
                      Email address
                    </span>
                    <span className="mt-2 flex min-h-12 items-center gap-3 border border-black/10 bg-white px-3 transition focus-within:border-ink">
                      <Mail className="h-4 w-4 text-clay-deep" />
                      <input
                        className="w-full bg-transparent text-sm font-medium outline-none placeholder:text-muted-light"
                        onChange={(event) => setEmail(event.target.value)}
                        placeholder="you@example.com"
                        required
                        type="email"
                        value={email}
                      />
                    </span>
                  </label>

                  <label className="block">
                    <span className="text-xs font-bold uppercase tracking-[0.14em] text-muted">
                      Password
                    </span>
                    <span className="mt-2 flex min-h-12 items-center gap-3 border border-black/10 bg-white px-3 transition focus-within:border-ink">
                      <LockKeyhole className="h-4 w-4 text-clay-deep" />
                      <input
                        className="w-full bg-transparent text-sm font-medium outline-none placeholder:text-muted-light"
                        minLength={6}
                        onChange={(event) => setPassword(event.target.value)}
                        placeholder="Enter password"
                        required
                        type={showPassword ? 'text' : 'password'}
                        value={password}
                      />
                      <button
                        aria-label="Show password"
                        className="text-muted transition hover:text-ink"
                        onClick={() => setShowPassword((current) => !current)}
                        type="button"
                      >
                        <Eye className="h-4 w-4" />
                      </button>
                    </span>
                  </label>

                  <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
                    <label className="inline-flex items-center gap-2 font-semibold text-muted">
                      <input
                        className="h-4 w-4 accent-ink"
                        type="checkbox"
                      />
                      Remember me
                    </label>
                    <Link
                      className="font-bold text-clay-deep transition hover:text-ink"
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
