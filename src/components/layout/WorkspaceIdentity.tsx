import { ChevronRight, Store } from 'lucide-react'
import { Link } from 'react-router-dom'
import { APP_CONFIG } from '../../config/app.config'
import { BUSINESS_CATEGORY_TEMPLATES } from '../../config/businessCategories.config'
import { useBusinessConfig } from '../../hooks/useBusinessConfig'

interface WorkspaceIdentityProps {
  onNavigate?: () => void
}

/**
 * Workspace identity card displayed in the sidebar.
 * Reflects the active business name and category when configured,
 * or falls back to the neutral unconfigured placeholder.
 */
export function WorkspaceIdentity({ onNavigate }: WorkspaceIdentityProps) {
  const { config } = useBusinessConfig()

  const isConfigured = Boolean(config && config.metadata.isConfigured)
  const categoryName =
    isConfigured && config
      ? BUSINESS_CATEGORY_TEMPLATES[config.profile.categoryId]?.name
      : undefined

  const workspaceName =
    isConfigured && config
      ? config.profile.businessName
      : APP_CONFIG.workspacePlaceholder.name
  const workspaceSubtitle =
    categoryName ?? APP_CONFIG.workspacePlaceholder.status

  return (
    <Link
      to="/workspace"
      onClick={onNavigate}
      className="group flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50/80 p-3 transition-colors hover:border-purple-200 hover:bg-purple-50/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-600"
    >
      <div className="flex min-w-0 items-center gap-2.5">
        <span
          className={[
            'flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border shadow-2xs transition-colors',
            isConfigured
              ? 'border-purple-600 bg-purple-600 text-white'
              : 'border-purple-200 bg-white text-purple-700',
          ].join(' ')}
        >
          <Store className="h-4 w-4" aria-hidden="true" />
        </span>
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-slate-900">
            {workspaceName}
          </p>
          <p className="truncate text-xs text-slate-500">{workspaceSubtitle}</p>
        </div>
      </div>
      <ChevronRight
        className="h-4 w-4 shrink-0 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-purple-600"
        aria-hidden="true"
      />
    </Link>
  )
}
