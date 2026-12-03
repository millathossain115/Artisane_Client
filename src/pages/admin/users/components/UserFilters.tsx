import { RotateCcw, Search } from 'lucide-react'
import { useState, type Dispatch, type SetStateAction } from 'react'

import {
  MobileFilterButton,
  MobileFilterModal,
} from '../../../../components/layout/MobileFilterModal'

import type { UserRole, UserStatus } from '../../../../features/users/userApi'
import { PAGE_SIZE_OPTIONS } from '../userTableUtils'

type UserFiltersProps = {
  onResetFilters: () => void
  pageSize: number
  roleFilter: UserRole | ''
  searchTerm: string
  setCurrentPage: Dispatch<SetStateAction<number>>
  setPageSize: Dispatch<SetStateAction<number>>
  setRoleFilter: Dispatch<SetStateAction<UserRole | ''>>
  setSearchTerm: Dispatch<SetStateAction<string>>
  setStatusFilter: Dispatch<SetStateAction<UserStatus | ''>>
  statusFilter: UserStatus | ''
}

function UserFilters({
  onResetFilters,
  pageSize,
  roleFilter,
  searchTerm,
  setCurrentPage,
  setPageSize,
  setRoleFilter,
  setSearchTerm,
  setStatusFilter,
  statusFilter,
}: UserFiltersProps) {
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false)
  const activeFilterCount =
    (roleFilter !== '' ? 1 : 0) +
    (statusFilter !== '' ? 1 : 0) +
    (pageSize !== PAGE_SIZE_OPTIONS[1] ? 1 : 0)
  const hasActiveFilters = searchTerm.trim() !== '' || activeFilterCount > 0

  const filterSelects = (
    <>
      <label className="grid gap-1.5 text-xs font-bold">
        Role
        <select
          className="min-h-9 border border-black/10 bg-white px-2 text-xs font-bold outline-none transition focus:border-ink"
          onChange={(event) => {
            setRoleFilter(event.target.value as UserRole | '')
            setCurrentPage(1)
          }}
          value={roleFilter}
        >
          <option value="">All roles</option>
          <option value="super_admin">Super Admin</option>
          <option value="user">User</option>
          <option value="admin">Admin</option>
        </select>
      </label>

      <label className="grid gap-1.5 text-xs font-bold">
        Status
        <select
          className="min-h-9 border border-black/10 bg-white px-2 text-xs font-bold outline-none transition focus:border-ink"
          onChange={(event) => {
            setStatusFilter(event.target.value as UserStatus | '')
            setCurrentPage(1)
          }}
          value={statusFilter}
        >
          <option value="">All status</option>
          <option value="active">Active</option>
          <option value="blocked">Blocked</option>
        </select>
      </label>

      <label className="grid gap-1.5 text-xs font-bold">
        Rows
        <select
          className="min-h-9 border border-black/10 bg-white px-2 text-xs font-bold outline-none transition focus:border-ink"
          onChange={(event) => {
            setPageSize(Number(event.target.value))
            setCurrentPage(1)
          }}
          value={pageSize}
        >
          {PAGE_SIZE_OPTIONS.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </label>
    </>
  )

  return (
    <div className="grid gap-2 border-b border-black/10 p-3 sm:p-4 2xl:grid-cols-[minmax(0,1fr)_auto_auto] 2xl:items-end">
      <div className="flex items-end gap-2">
        <label className="grid flex-1 gap-1.5 text-xs font-bold">
          Search users
          <span className="relative">
            <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted" />
            <input
              className="min-h-9 w-full border border-black/10 pl-8 pr-2 text-xs font-semibold outline-none transition placeholder:text-muted-light focus:border-ink"
              onChange={(event) => {
                setSearchTerm(event.target.value)
                setCurrentPage(1)
              }}
              placeholder="Name, email, phone, or city"
              type="search"
              value={searchTerm}
            />
          </span>
        </label>
        <MobileFilterButton
          activeCount={activeFilterCount}
          onClick={() => setIsMobileFilterOpen(true)}
        />
      </div>

      <div className="hidden sm:grid sm:grid-cols-3 sm:gap-2">
        {filterSelects}
      </div>

      <button
        className="hidden min-h-9 items-center justify-center gap-1.5 border border-black/10 bg-white px-3 text-xs font-bold text-ink transition hover:border-ink disabled:cursor-not-allowed disabled:opacity-45 sm:inline-flex"
        disabled={!hasActiveFilters}
        onClick={onResetFilters}
        type="button"
      >
        <RotateCcw className="h-3.5 w-3.5" />
        Reset
      </button>

      <MobileFilterModal
        isOpen={isMobileFilterOpen}
        onClose={() => setIsMobileFilterOpen(false)}
        onReset={onResetFilters}
        title="Filter users"
      >
        {filterSelects}
      </MobileFilterModal>
    </div>
  )
}

export default UserFilters
