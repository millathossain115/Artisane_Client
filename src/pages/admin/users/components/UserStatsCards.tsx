import type { LucideIcon } from 'lucide-react'

type UserStatsCardsProps = {
  isLoading: boolean
  kpis: {
    icon: LucideIcon
    label: string
    value: number
  }[]
}

function UserStatsCards({ isLoading, kpis }: UserStatsCardsProps) {
  return (
    <div className="grid grid-cols-2 gap-2.5 sm:gap-4 2xl:grid-cols-4">
      {kpis.map((item) => {
        const Icon = item.icon

        return (
          <div
            className="border border-black/10 bg-white p-3.5 sm:p-5"
            key={item.label}
          >
            <div className="flex min-w-0 items-center justify-between gap-3">
              <span className="min-w-0 truncate text-sm font-bold text-muted">
                {item.label}
              </span>
              <span className="grid h-10 w-10 place-items-center bg-surface-muted text-clay-deep">
                <Icon className="h-5 w-5" />
              </span>
            </div>
            <p className="mt-2.5 truncate text-2xl font-bold sm:mt-4 sm:text-4xl">
              {isLoading ? '...' : item.value}
            </p>
          </div>
        )
      })}
    </div>
  )
}

export default UserStatsCards
