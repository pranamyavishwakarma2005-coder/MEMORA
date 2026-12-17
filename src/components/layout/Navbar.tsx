import { Layers, Menu, Store } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import { APP_CONFIG, APP_NAV_ITEMS } from '../../config/app.config'
import { useBusinessConfig } from '../../hooks/useBusinessConfig'
import { Badge } from '../common/Badge'

interface NavbarProps {
  mobileSidebarOpen: boolean
  onOpenMobileSidebar: () => void
}

/** Top application header bar displaying mobile menu trigger, current route title, and live workspace indicator. */
export function Navbar({
  mobileSidebarOpen,
  onOpenMobileSidebar,
}: NavbarProps) {
  const { pathname } = useLocation()
  const { config } = useBusinessConfig()

  const activeRoute = APP_NAV_ITEMS.find((item) => item.to === pathname)
  const pageTitle = activeRoute?.label ?? APP_CONFIG.name

  const isConfigured = Boolean(config && config.metadata.isConfigured)
  const workspaceLabel =
    isConfigured && config
      ? config.profile.businessName
      : 'Workspace: Unconfigured'

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-xs">
      <div className="flex h-16 items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <div className="flex min-w-0 items-center gap-3">
          <button
            type="button"
            onClick={onOpenMobileSidebar}
            aria-expanded={mobileSidebarOpen}
            aria-controls="mobile-sidebar"
            aria-label="Open navigation menu"
            className="inline-flex items-center justify-center rounded-lg border border-slate-200 bg-white p-2 text-slate-600 hover:bg-slate-50 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-600 lg:hidden"
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
          </button>

          <Link
            to="/"
            className="flex items-center gap-2 text-slate-900 lg:hidden"
            aria-label="MEMORA Home"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-purple-600 text-white">
              <Layers className="h-4 w-4" aria-hidden="true" />
            </span>
          </Link>

          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-slate-900 sm:text-base">
              {pageTitle}
            </p>
            {activeRoute && (
              <p className="hidden truncate text-xs text-slate-500 sm:block">
                {activeRoute.description}
              </p>
            )}
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-2.5">
          <Link
            to="/workspace"
            title={workspaceLabel}
            className={[
              'hidden items-center gap-2 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors sm:inline-flex',
              isConfigured
                ? 'border-purple-200 bg-purple-50/70 text-purple-900 hover:bg-purple-100/70'
                : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-purple-200 hover:bg-purple-50/60 hover:text-purple-800',
            ].join(' ')}
          >
            <Store className="h-3.5 w-3.5 shrink-0 text-purple-600" aria-hidden="true" />
            <span className="max-w-44 truncate">{workspaceLabel}</span>
          </Link>
          <span className="hidden md:inline-flex">
            <Badge variant="purple">{APP_CONFIG.checkpointLabel}</Badge>
          </span>
        </div>
      </div>
    </header>
  )
}
