import { Eye, LockKeyhole, Mail, ShieldCheck, UserRound } from 'lucide-react'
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
        <section className="w-full pb-10 lg:pb-14">
          <div className="grid overflow-hidden border border-black/10 bg-white shadow-[0_18px_45px_rgba(24,21,18,0.08)] lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)]">
            <section className="flex items-center bg-white">
              <div className="mx-auto w-full max-w-lg p-5 sm:p-8 lg:p-10">
              <div>
                <p className="text-sm font-bold text-clay-deep">
                  Join the marketplace
                </p>
                <h1 className="mt-1 text-3xl font-bold">Register</h1>
                <p className="mt-2 text-sm leading-6 text-muted">
                  Create an account to save favorite pieces, checkout faster,
                  and follow maker drops.
                </p>
              </div>

              <form className="mt-5 space-y-4" onSubmit={handleSubmit}>
                <label className="block">
                  <span className="text-xs font-bold uppercase tracking-[0.14em] text-muted">
                    Full name
                  </span>
                  <span className="mt-2 flex min-h-12 items-center gap-3 border border-black/10 bg-white px-3 transition focus-within:border-ink">
                    <UserRound className="h-4 w-4 text-clay-deep" />
                    <input
                      className="w-full bg-transparent text-sm font-medium outline-none placeholder:text-muted-light"
                      onChange={(event) => setName(event.target.value)}
                      placeholder="Your name"
                      required
                      type="text"
                      value={name}
                    />
                  </span>
                </label>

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
                    Phone number
                  </span>
                  <span className="mt-2 flex min-h-12 items-center gap-3 border border-black/10 bg-white px-3 transition focus-within:border-ink">
                    <UserRound className="h-4 w-4 text-clay-deep" />
                    <input
                      className="w-full bg-transparent text-sm font-medium outline-none placeholder:text-muted-light"
                      onChange={(event) => setPhone(event.target.value)}
                      placeholder="01700000000"
                      required
                      type="tel"
                      value={phone}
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
                      minLength={8}
                      onChange={(event) => setPassword(event.target.value)}
                      placeholder="Create password"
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
                  <PasswordStrengthMeter password={password} />
                </label>

                <label className="inline-flex items-start gap-2.5 text-xs font-medium leading-6 text-muted">
                  <input
                    className="mt-1 h-4 w-4 accent-ink"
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

            <aside className="relative min-h-[20rem] overflow-hidden bg-ink text-white lg:min-h-[42rem]">
              <img
                alt="Handmade color palette"
                className="absolute inset-0 h-full w-full object-cover opacity-72 transition duration-700 hover:scale-[1.02]"
                src={paletteImage}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/36 to-ink/8" />
              <div className="relative flex h-full min-h-[20rem] flex-col justify-end p-6 sm:p-8 lg:min-h-[42rem] lg:p-10">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-peach">
                  Maker-first shopping
                </p>
                <h2 className="mt-3 max-w-md font-display text-4xl font-bold leading-tight sm:text-5xl">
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
