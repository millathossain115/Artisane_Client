import { formatCount } from '../../../dashboard/dashboardFormat'
import {
  formatCurrency,
  truncateText,
  type AnalyticsTableRow,
} from '../adminAnalyticsUtils'

type AnalyticsDataTableProps = {
  emptyText: string
  rows: AnalyticsTableRow[]
  valueKind?: 'count' | 'currency'
}

function AnalyticsDataTable({
  emptyText,
  rows,
  valueKind = 'currency',
}: AnalyticsDataTableProps) {
  if (!rows.length) {
    return (
      <p className="py-8 text-sm font-semibold text-muted">{emptyText}</p>
    )
  }

  return (
    <>
      <div className="grid gap-2 lg:hidden">
        {rows.map((row) => (
          <div
            className="flex items-start justify-between gap-3 border border-black/10 bg-white p-3 text-sm"
            key={row.label}
          >
            <div className="min-w-0">
              <p className="truncate font-bold" title={row.label}>
                {row.label}
              </p>
              {row.detail ? (
                <p className="mt-1 truncate text-xs text-muted" title={row.detail}>
                  {row.detail}
                </p>
              ) : null}
            </div>
            <div className="shrink-0 text-right">
              <p className="whitespace-nowrap font-bold">
                {valueKind === 'currency'
                  ? formatCurrency(row.metric)
                  : formatCount(row.metric)}
              </p>
              {row.secondary !== undefined ? (
                <p className="text-[11px] font-semibold text-muted">
                  {formatCount(row.secondary)} sold
                </p>
              ) : null}
            </div>
          </div>
        ))}
      </div>

      <div className="hidden overflow-hidden lg:block">
        <table className="w-full table-fixed text-left text-sm">
        <colgroup>
          <col className="w-[58%]" />
          <col />
        </colgroup>
        <tbody>
          {rows.map((row) => (
            <tr
              className="border-b border-black/10 last:border-b-0"
              key={row.label}
            >
              <td className="py-3 pr-2 align-top">
                <p
                  className="min-w-0 truncate font-bold"
                  title={row.label}
                >
                  {truncateText(row.label, 32)}
                </p>
                {row.detail ? (
                  <p
                    className="mt-1 min-w-0 truncate text-xs text-muted"
                    title={row.detail}
                  >
                    {truncateText(row.detail, 34)}
                  </p>
                ) : null}
              </td>
              <td className="py-3 pl-2 text-right align-top">
                <div className="flex flex-col items-end gap-0.5">
                  <span className="whitespace-nowrap font-bold">
                    {valueKind === 'currency'
                      ? formatCurrency(row.metric)
                      : formatCount(row.metric)}
                  </span>
                  {row.secondary !== undefined ? (
                    <span className="whitespace-nowrap text-[11px] font-semibold text-muted">
                      {formatCount(row.secondary)} sold
                    </span>
                  ) : null}
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      </div>
    </>
  )
}

export default AnalyticsDataTable
