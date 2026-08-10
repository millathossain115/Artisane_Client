import { ShieldCheck } from 'lucide-react'

type OrderFraudRiskSectionProps = {
  fraudFlags: string[]
  fraudRisk: string
}

function OrderFraudRiskSection({
  fraudFlags,
  fraudRisk,
}: OrderFraudRiskSectionProps) {
  return (
    <section
      className={`mt-5 border p-3 ${
        fraudRisk === 'high'
          ? 'border-copper/30 bg-clay-soft'
          : fraudRisk === 'medium'
            ? 'border-warning/25 bg-warning-soft'
            : 'border-success-strong/20 bg-success-soft'
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span
            className={`grid h-8 w-8 place-items-center text-white ${
              fraudRisk === 'high'
                ? 'bg-clay'
                : fraudRisk === 'medium'
                  ? 'bg-warning'
                  : 'bg-success'
            }`}
          >
            <ShieldCheck className="h-4 w-4" />
          </span>
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-ink">
            Fraud Risk & Security Verification
          </p>
        </div>

        <span
          className={`px-3 py-1 text-xs font-bold uppercase tracking-wider ${
            fraudRisk === 'high'
              ? 'bg-clay-soft text-clay'
              : fraudRisk === 'medium'
                ? 'bg-warning-soft text-warning'
                : 'bg-success-soft text-success'
          }`}
        >
          {fraudRisk}
        </span>
      </div>

      {fraudFlags.length ? (
        <div className="mt-3 grid gap-2">
          <span className="text-xs font-bold text-muted">
            Risk indicators flagged:
          </span>
          <ul className="grid gap-1.5 pl-4 text-xs font-semibold text-clay">
            {fraudFlags.map((flag, index) => (
              <li className="list-disc" key={index}>
                {flag}
              </li>
            ))}
          </ul>
        </div>
      ) : (
        <p className="mt-3 text-xs font-semibold text-success">
          No fraud warnings or anomalies flagged for this order.
        </p>
      )}
    </section>
  )
}

export default OrderFraudRiskSection
