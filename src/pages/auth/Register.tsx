import {
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
  Phone,
  ShieldCheck,
  UserRound,
} from 'lucide-react'
import type { FormEvent } from 'react'
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { toast } from 'sonner'

import paletteImage from '../../assets/home-banners/palette-optimized.webp'
import PasswordStrengthMeter from '../../components/auth/PasswordStrengthMeter'
import Footer from '../../components/layout/Footer'
import Navbar from '../../components/layout/Navbar'
import {
  loginWithGoogle,
  register,
  saveAuthSession,
} from '../../features/auth/authApi'
import { isPasswordMediumEnough } from '../../features/auth/passwordStrength'
import { syncCartForCurrentUser } from '../../features/cart/cartSlice'
import { useAppDispatch } from '../../redux/hooks'
import GoogleAuthButton from './GoogleAuthButton'

function Register() {
  const navigate = useNavigate()
  const dispatch = useAppDispatch()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [status, setStatus] = useState('')
  const [error, setError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const isPasswordValid = isPasswordMediumEnough(password)

  function handleAuthSuccess(message: string) {
    dispatch(syncCartForCurrentUser())
    setStatus(message)

    window.setTimeout(() => {
      navigate('/')
    }, 500)
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setStatus('')
    setError('')
    setIsSubmitting(true)

    try {
      const response = await register({ name, email, phone, password })

      if (!response.data) {
        throw new Error('Registration succeeded but no auth data was returned.')
      }

      saveAuthSession(response.data)
      handleAuthSuccess(response.message)
    } catch (caughtError) {
      const msg =
        caughtError instanceof Error
          ? caughtError.message
          : 'Unable to register right now.'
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

      saveAuthSession(response.data)
      handleAuthSuccess(response.message)
    } catch (caughtError) {
      const msg =
        caughtError instanceof Error
          ? caughtError.message
          : 'Unable to continue with Google right now.'
      setError(msg)
      toast.error(msg)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen bg-canvas text-ink">
      <Navbar />

      <main>
        <section className="w-full pb-6 lg:pb-14">
          <div className="grid overflow-hidden border-b border-black/10 bg-white lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] lg:border lg:shadow-[0_18px_45px_rgba(24,21,18,0.08)]">
            <section className="flex items-center bg-white">
              <div className="mx-auto w-full max-w-lg px-4 py-6 sm:p-8 lg:p-10">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-clay-deep sm:text-sm sm:normal-case sm:tracking-normal">
                  Join the marketplace
                </p>
                <h1 className="mt-1 text-2xl font-bold sm:text-3xl">Register</h1>
                <p className="mt-1 text-sm leading-6 text-muted sm:mt-2">
                  Create an account to save favorite pieces, checkout faster,
                  and follow maker drops.
                </p>
              </div>

              <form className="mt-4 space-y-3.5 sm:mt-5 sm:space-y-4" onSubmit={handleSubmit}>
                <label className="block" htmlFor="register-name">
                  <span className="text-xs font-bold uppercase tracking-[0.14em] text-muted">
                    Full name
                  </span>
                  <span className="mt-1.5 flex min-h-11 items-center gap-3 border border-black/10 bg-white px-3 transition focus-within:border-ink sm:mt-2 sm:min-h-12">
                    <UserRound className="h-4 w-4 shrink-0 text-clay-deep" />
                    <input
                      autoComplete="name"
                      className="w-full min-w-0 bg-transparent text-base font-medium outline-none placeholder:text-muted-light sm:text-sm"
                      enterKeyHint="next"
                      id="register-name"
                      name="name"
                      onChange={(event) => setName(event.target.value)}
                      placeholder="Your name"
                      required
                      type="text"
                      value={name}
                    />
                  </span>
                </label>

                <label className="block" htmlFor="register-email">
                  <span className="text-xs font-bold uppercase tracking-[0.14em] text-muted">
                    Email address
                  </span>
                  <span className="mt-1.5 flex min-h-11 items-center gap-3 border border-black/10 bg-white px-3 transition focus-within:border-ink sm:mt-2 sm:min-h-12">
                    <Mail className="h-4 w-4 shrink-0 text-clay-deep" />
                    <input
                      autoComplete="username"
                      className="w-full min-w-0 bg-transparent text-base font-medium outline-none placeholder:text-muted-light sm:text-sm"
                      enterKeyHint="next"
                      id="register-email"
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

                <label className="block" htmlFor="register-phone">
                  <span className="text-xs font-bold uppercase tracking-[0.14em] text-muted">
                    Phone number
                  </span>
                  <span className="mt-1.5 flex min-h-11 items-center gap-3 border border-black/10 bg-white px-3 transition focus-within:border-ink sm:mt-2 sm:min-h-12">
                    <Phone className="h-4 w-4 shrink-0 text-clay-deep" />
                    <input
                      autoComplete="tel"
                      className="w-full min-w-0 bg-transparent text-base font-medium outline-none placeholder:text-muted-light sm:text-sm"
                      enterKeyHint="next"
                      id="register-phone"
                      inputMode="tel"
                      name="phone"
                      onChange={(event) => setPhone(event.target.value)}
                      placeholder="01700000000"
                      required
                      type="tel"
                      value={phone}
                    />
                  </span>
                </label>

                <label className="block" htmlFor="register-password">
                  <span className="text-xs font-bold uppercase tracking-[0.14em] text-muted">
                    Password
                  </span>
                  <span className="mt-1.5 flex min-h-11 items-center gap-3 border border-black/10 bg-white px-3 transition focus-within:border-ink sm:mt-2 sm:min-h-12">
                    <LockKeyhole className="h-4 w-4 shrink-0 text-clay-deep" />
                    <input
                      autoComplete="new-password"
                      className="w-full min-w-0 bg-transparent text-base font-medium outline-none placeholder:text-muted-light sm:text-sm"
                      enterKeyHint="done"
                      id="register-password"
                      minLength={8}
                      name="password"
                      onChange={(event) => setPassword(event.target.value)}
                      placeholder="Create password"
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
                  <PasswordStrengthMeter password={password} />
                </label>

                <label className="inline-flex min-h-10 items-start gap-2.5 text-xs font-medium leading-6 text-muted">
                  <input
                    className="mt-1 h-4 w-4 shrink-0 accent-ink"
                    type="checkbox"
                  />
                  I agree to receive order updates and accept the Artisane
                  terms.
                </label>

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
                  disabled={isSubmitting || !isPasswordValid}
                  type="submit"
                >
                  {isSubmitting ? 'Creating account...' : 'Create account'}
                  <ShieldCheck className="h-4 w-4" />
                </button>
              </form>

              <p className="mt-5 text-center text-sm font-medium text-muted">
                Already have an account?{' '}
                <Link
                  className="font-bold text-ink transition hover:text-clay-deep"
                  to="/login"
                >
                  Login
                </Link>
              </p>
              </div>
            </section>

            <aside className="relative hidden overflow-hidden bg-ink text-white lg:block lg:min-h-[42rem]">
              <img
                alt="Handmade color palette"
                className="absolute inset-0 h-full w-full object-cover opacity-72 transition duration-700 hover:scale-[1.02]"
                src={paletteImage}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/36 to-ink/8" />
              <div className="relative flex h-full flex-col justify-end lg:min-h-[42rem] lg:p-10">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-peach">
                  Maker-first shopping
                </p>
                <h2 className="mt-3 max-w-md font-display text-5xl font-bold leading-tight">
                  Create your Artisane account.
                </h2>
                <p className="mt-4 max-w-md text-sm leading-6 text-white/78">
                  Save carts, manage delivery details, and revisit pieces you
                  love.
                </p>
              </div>
            </aside>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}

export default Register
