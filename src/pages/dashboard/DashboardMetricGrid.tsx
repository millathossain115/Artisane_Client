import type { LucideIcon } from 'lucide-react'

export type DashboardMetric = {
  detail: string
  icon: LucideIcon
  label: string
  value: string
}

type DashboardMetricGridProps = {
  metrics: DashboardMetric[]
}

function DashboardMetricGrid({ metrics }: DashboardMetricGridProps) {
  const desktopGridClass =
    metrics.length === 5 ? '2xl:grid-cols-5' : '2xl:grid-cols-4'

  return (
    <section className={`grid grid-cols-2 gap-2.5 sm:gap-4 ${desktopGridClass}`}>
      {metrics.map((metric) => {
        const Icon = metric.icon

        return (
          <article
            className="border border-black/10 bg-white p-3.5 transition hover:-translate-y-0.5 hover:shadow-[0_18px_32px_rgba(24,21,18,0.08)] sm:p-4"
            key={metric.label}
          >
            <div className="flex min-w-0 items-center justify-between gap-4">
              <span className="min-w-0 truncate text-sm font-bold text-muted">
                {metric.label}
              </span>
              <span className="grid h-8 w-8 place-items-center bg-surface-muted text-clay-deep">
                <Icon className="h-4 w-4" />
              </span>
            </div>
            <p
              className="mt-2 truncate text-xl font-bold sm:mt-3 sm:text-2xl"
              title={metric.value}
            >
              {metric.value}
            </p>
            <p className="mt-1 truncate text-xs font-semibold text-muted">
              {metric.detail}
            </p>
          </article>
        )
      })}
    </section>
  )
}

export default DashboardMetricGrid
