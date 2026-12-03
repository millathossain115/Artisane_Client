import { useEffect, useState } from 'react'
import { ArrowRight, Check, Copy, Flame } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useGetActivePromoQuery } from '../../features/promo/promoApi'

function calculateTimeLeft(endsAt: string | undefined, now: number) {
  if (!endsAt) return { days: 0, hours: 0, minutes: 0, seconds: 0, isExpired: true }

  const difference = new Date(endsAt).getTime() - now
  if (difference <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isExpired: true }
  }

  return {
    days: Math.floor(difference / (1000 * 60 * 60 * 24)),
    hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((difference / 1000 / 60) % 60),
    seconds: Math.floor((difference / 1000) % 60),
    isExpired: false,
  }
}

function FlashDealBanner() {
  const { data: promo, isLoading } = useGetActivePromoQuery()
  const [now, setNow] = useState(() => Date.now())
  const [copied, setCopied] = useState(false)
  const timeLeft = calculateTimeLeft(promo?.endsAt, now)

  useEffect(() => {
    if (!promo?.endsAt) return

    const endsAtMs = new Date(promo.endsAt).getTime()
    if (endsAtMs <= Date.now()) return

    const timer = setInterval(() => {
      const current = Date.now()
      setNow(current)
      if (endsAtMs <= current) {
        clearInterval(timer)
      }
    }, 1000)

    return () => clearInterval(timer)
  }, [promo?.endsAt])

  if (
    isLoading ||
    !promo ||
    !promo.isActive ||
    promo.enableAutoDiscount === false ||
    timeLeft.isExpired
  ) {
    return null
  }

  const voucherCode =
    promo.enableVoucher !== false
      ? promo.voucherCode || promo.code
      : undefined

  const handleCopyVoucher = () => {
    if (!voucherCode) return
    navigator.clipboard.writeText(voucherCode)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <section className="border-y border-black/10 bg-ink px-4 py-6 sm:py-8 text-white sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 text-center md:flex-row md:text-left">
        {/* Left: Icon + Title */}
        <div className="flex items-center gap-3">
          <span className="grid h-9 w-9 shrink-0 place-items-center bg-clay text-white">
            <Flame className="h-5 w-5" />
          </span>
          <div>
            <div className="flex items-center justify-center gap-2 md:justify-start">
              <span className="bg-clay px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
                Flash Deal
              </span>
              {promo.description && (
                <span className="hidden text-xs text-peach sm:inline">
                  {promo.description}
                </span>
              )}
            </div>
            <h3 className="mt-0.5 text-base font-bold text-white sm:text-lg">
              {promo.title}
            </h3>
          </div>
        </div>

        {/* Right: Timer & Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-3">
          {/* Project styled Timer */}
          <div className="flex items-center gap-1.5 border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-bold">
            <span className="text-peach">
              {String(timeLeft.days).padStart(2, '0')}d
            </span>
            <span className="text-white/40">:</span>
            <span className="text-peach">
              {String(timeLeft.hours).padStart(2, '0')}h
            </span>
            <span className="text-white/40">:</span>
            <span className="text-peach">
              {String(timeLeft.minutes).padStart(2, '0')}m
            </span>
            <span className="text-white/40">:</span>
            <span className="text-peach">
              {String(timeLeft.seconds).padStart(2, '0')}s
            </span>
          </div>

          {voucherCode && (
            <button
              className="inline-flex items-center gap-1.5 border border-dashed border-peach/50 bg-white/10 px-3 py-1.5 text-xs font-bold tracking-wider text-peach transition hover:bg-white/20"
              onClick={handleCopyVoucher}
              type="button"
            >
              <span>{voucherCode}</span>
              {copied ? (
                <Check className="h-3.5 w-3.5 text-green-400" />
              ) : (
                <Copy className="h-3.5 w-3.5" />
              )}
            </button>
          )}



          {/* CTA Link */}
          {promo.buttonLink && (
            <Link
              className="inline-flex items-center gap-1.5 bg-clay px-4 py-1.5 text-xs font-bold text-white transition hover:bg-clay"
              to={promo.buttonLink}
            >
              {promo.buttonText || 'Shop offer'}
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          )}
        </div>
      </div>
    </section>
  )
}

export default FlashDealBanner
