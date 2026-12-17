import { ChevronRight, Store } from 'lucide-react'
import { Link } from 'react-router-dom'
import { APP_CONFIG } from '../../config/app.config'

interface WorkspaceIdentityProps {
  onNavigate?: () => void
}

/**
 * Industry-neutral workspace identity placeholder displayed in the sidebar.
 * Will later reflect the active business profile and selected category.
 */
export function WorkspaceIdentity({ onNavigate }: WorkspaceIdentityProps) {
  return (
    <Link
      to="/workspace"
      onClick={onNavigate}
      className="group flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50/80 p-3 transition-colors hover:border-purple-200 hover:bg-purple-50/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-600"
    >
      <div className="flex min-w-0 items-center gap-2.5">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-purple-200 bg-white text-purple-700 shadow-2xs">
          <Store className="h-4 w-4" aria-hidden="true" />
        </span>
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-slate-900">
            {APP_CONFIG.workspacePlaceholder.name}
          </p>
          <p className="truncate text-xs text-slate-500">
            {APP_CONFIG.workspacePlaceholder.status}
          </p>
        </div>
      </div>
      <ChevronRight
        className="h-4 w-4 shrink-0 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-purple-600"
        aria-hidden="true"
      />
    </Link>
  )
}
