import {
  ChevronLeft,
  ChevronRight,
  CircleSlash,
  Mail,
  MapPin,
  Pencil,
  ShieldCheck,
  Trash2,
} from 'lucide-react'
import type { Dispatch, SetStateAction } from 'react'

import type { ViewMode } from '../../../../components/layout/ViewModeToggle'
import { isAdminRole } from '../../../../features/auth/authApi'
import type { AdminUser } from '../../../../features/users/userApi'
import UserRow from './UserRow'
import {
  formatDate,
  formatRole,
  formatStatus,
  getInitials,
} from '../userTableUtils'

type UserRowsTableProps = {
  onDelete: (user: AdminUser) => void
  onEdit: (user: AdminUser) => void
  onToggleStatus: (user: AdminUser) => void
  resultEnd: number
  resultStart: number
  safeCurrentPage: number
  setCurrentPage: Dispatch<SetStateAction<number>>
  totalPages: number
  totalUsers: number
  users: AdminUser[]
  viewMode?: ViewMode
}

function UserRowsTable({
  onDelete,
  onEdit,
  onToggleStatus,
  resultEnd,
  resultStart,
  safeCurrentPage,
  setCurrentPage,
  totalPages,
  totalUsers,
  users,
  viewMode = 'table',
}: UserRowsTableProps) {
  return (
    <>
      <div
        className={
          viewMode === 'card'
            ? 'grid gap-3 p-4 md:grid-cols-2 2xl:grid-cols-3'
            : 'grid gap-3 p-4 lg:hidden'
        }
      >
        {users.length ? (
          users.map((user) => {
            const isAdmin = isAdminRole(user.role)
            const isBlocked = user.status === 'blocked'

            return (
              <article
                className="border border-black/10 bg-white p-4"
                key={user._id}
              >
                <div className="flex items-start gap-3">
                  <span className="grid h-12 w-12 shrink-0 place-items-center overflow-hidden bg-surface-muted text-sm font-bold text-clay-deep">
                    {user.avatar ? (
                      <img
                        alt=""
                        className="h-full w-full object-cover"
                        src={user.avatar}
                      />
                    ) : (
                      getInitials(user.name)
                    )}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-bold">{user.name}</p>
                    <p className="mt-1 flex min-w-0 items-center gap-1 text-xs font-semibold text-muted">
                      <Mail className="h-3.5 w-3.5 shrink-0" />
                      <span className="truncate">{user.email}</span>
                    </p>
                    <div className="mt-2 flex flex-wrap gap-2">
                      <span
                        className={`inline-flex min-h-7 items-center px-2 text-xs font-bold ${
                          isAdmin
                            ? 'bg-ink text-white'
                            : 'bg-surface-muted text-clay-deep'
                        }`}
                      >
                        {formatRole(user.role)}
                      </span>
                      <span
                        className={`inline-flex min-h-7 items-center px-2 text-xs font-bold ${
                          isBlocked
                            ? 'bg-clay-soft text-clay'
                            : 'bg-success-soft text-success'
                        }`}
                      >
                        {formatStatus(user.status)}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-3 grid gap-1 border-t border-black/10 pt-3 text-xs font-semibold text-muted">
                  <p>{user.phone || 'No phone'}</p>
                  <p className="flex min-w-0 items-center gap-1">
                    <MapPin className="h-3.5 w-3.5 shrink-0 text-clay-deep" />
                    <span className="truncate">{user.city || 'No city'}</span>
                  </p>
                  <p className="line-clamp-2">{user.address || 'No address'}</p>
                  <p>Joined {formatDate(user.createdAt)}</p>
                </div>

                <div className="mt-3 flex justify-end gap-2">
                  <button
                    aria-label={`Edit ${user.name}`}
                    className="grid h-9 w-9 place-items-center border border-black/10 text-ink transition hover:border-ink hover:bg-white"
                    onClick={() => onEdit(user)}
                    type="button"
                  >
                    <Pencil className="h-4 w-4" />
                  </button>
                  <button
                    aria-label={
                      isBlocked ? `Unblock ${user.name}` : `Block ${user.name}`
                    }
                    className={`grid h-9 w-9 place-items-center border transition ${
                      isBlocked
                        ? 'border-success/20 text-success hover:bg-success-soft'
                        : 'border-copper/25 text-clay hover:bg-clay-soft'
                    }`}
                    onClick={() => onToggleStatus(user)}
                    type="button"
                  >
                    {isBlocked ? (
                      <ShieldCheck className="h-4 w-4" />
                    ) : (
                      <CircleSlash className="h-4 w-4" />
                    )}
                  </button>
                  <button
                    aria-label={`Delete ${user.name}`}
                    className="grid h-9 w-9 place-items-center border border-copper/25 text-clay transition hover:border-clay hover:bg-clay-soft"
                    onClick={() => onDelete(user)}
                    type="button"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </article>
            )
          })
        ) : (
          <p className="border border-black/10 bg-surface-muted p-5 text-center text-sm font-semibold text-muted">
            No users found.
          </p>
        )}
      </div>

      <div
        className={
          viewMode === 'card' ? 'hidden' : 'hidden overflow-hidden lg:block'
        }
      >
        <table className="w-full table-fixed border-collapse text-left text-sm">
          <thead className="bg-surface-muted text-xs uppercase text-muted">
            <tr>
              <th className="w-[34%] px-3 py-3 2xl:px-5">User</th>
              <th className="w-[18%] px-3 py-3 2xl:px-5">Access</th>
              <th className="w-[26%] px-3 py-3 2xl:px-5">Location</th>
              <th className="w-[12%] px-3 py-3 text-center 2xl:px-5">
                Joined
              </th>
              <th className="w-[10%] px-3 py-3 text-center 2xl:px-5">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {users.length ? (
              users.map((user) => (
                <UserRow
                  key={user._id}
                  onDelete={() => onDelete(user)}
                  onEdit={() => onEdit(user)}
                  onToggleStatus={() => onToggleStatus(user)}
                  user={user}
                />
              ))
            ) : (
              <tr className="border-t border-black/10">
                <td
                  className="px-5 py-6 text-center font-semibold text-muted"
                  colSpan={5}
                >
                  No users found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="flex flex-col gap-3 border-t border-black/10 px-5 py-4 md:flex-row md:items-center md:justify-between">
        <p className="text-sm font-semibold text-muted">
          Showing {resultStart}-{resultEnd} of {totalUsers} users.
        </p>

        <div className="flex items-center gap-2">
          <button
            aria-label="Previous page"
            className="inline-flex h-10 w-10 items-center justify-center border border-black/10 text-ink transition hover:border-ink disabled:cursor-not-allowed disabled:opacity-45"
            disabled={safeCurrentPage === 1}
            onClick={() => setCurrentPage((page) => Math.max(1, page - 1))}
            type="button"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <span className="min-w-24 text-center text-sm font-bold">
            Page {safeCurrentPage} of {totalPages}
          </span>
          <button
            aria-label="Next page"
            className="inline-flex h-10 w-10 items-center justify-center border border-black/10 text-ink transition hover:border-ink disabled:cursor-not-allowed disabled:opacity-45"
            disabled={safeCurrentPage === totalPages}
            onClick={() =>
              setCurrentPage((page) => Math.min(totalPages, page + 1))
            }
            type="button"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </>
  )
}

export default UserRowsTable
