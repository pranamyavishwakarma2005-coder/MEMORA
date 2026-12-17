import { useEffect } from 'react'
import { Layers, X } from 'lucide-react'
import { Link, NavLink } from 'react-router-dom'
import { APP_CONFIG, APP_NAV_ITEMS } from '../../config/app.config'
import type { NavItem, NavSection } from '../../types/platform.types'
import { WorkspaceIdentity } from './WorkspaceIdentity'

interface SidebarProps {
  mobileOpen: boolean
  onCloseMobile: () => void
}

const SECTION_LABELS: Record<NavSection, string> = {
  workspace: 'Workspace',
  platform: 'Platform & Setup',
}

function sidebarLinkClass({ isActive }: { isActive: boolean }): string {
  return [
    'group flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-600',
    isActive
      ? 'bg-purple-50 text-purple-700 ring-1 ring-inset ring-purple-200'
      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900',
  ].join(' ')
}

function SidebarContent({ onNavigate }: { onNavigate?: () => void }) {
  const sections: NavSection[] = ['workspace', 'platform']

  const itemsBySection = (section: NavSection): readonly NavItem[] =>
    APP_NAV_ITEMS.filter((item) => item.section === section)

  return (
    <div className="flex h-full flex-col bg-white">
      <div className="flex items-center justify-between border-b border-slate-200 px-4 py-4">
        <Link
          to="/"
          onClick={onNavigate}
          className="flex items-center gap-2.5 text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-600"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-purple-600 text-white shadow-xs">
            <Layers className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <span className="block text-base font-bold tracking-tight text-slate-900">
              {APP_CONFIG.name}
            </span>
            <span className="block text-[11px] font-medium text-slate-500">
              Business Memory OS
            </span>
          </div>
        </Link>

        {onNavigate && (
          <button
            type="button"
            onClick={onNavigate}
            aria-label="Close navigation sidebar"
            className="inline-flex rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-900 lg:hidden"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        )}
      </div>

      <div className="px-3 pt-4">
        <WorkspaceIdentity onNavigate={onNavigate} />
      </div>

      <nav
        aria-label="Sidebar navigation"
        className="flex-1 space-y-6 overflow-y-auto px-3 py-5"
      >
        {sections.map((section) => (
          <div key={section}>
            <p className="px-3 text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
              {SECTION_LABELS[section]}
            </p>
            <ul className="mt-2 space-y-1">
              {itemsBySection(section).map((item) => {
                const Icon = item.icon
                return (
                  <li key={item.to}>
                    <NavLink
                      to={item.to}
                      end={item.to === '/'}
                      onClick={onNavigate}
                      className={sidebarLinkClass}
                    >
                      {({ isActive }) => (
                        <>
                          <Icon
                            className={`h-4 w-4 shrink-0 ${
                              isActive
                                ? 'text-purple-700'
                                : 'text-slate-400 group-hover:text-slate-700'
                            }`}
                            aria-hidden="true"
                          />
                          <span>{item.label}</span>
                        </>
                      )}
                    </NavLink>
                  </li>
                )
              })}
            </ul>
          </div>
        ))}
      </nav>

      <div className="border-t border-slate-200 px-4 py-3 text-xs text-slate-500">
        <p className="font-medium text-slate-700">Local Shell Mode</p>
        <p className="mt-0.5 text-slate-400">
          No backend or auth connected yet
        </p>
      </div>
    </div>
  )
}

/**
 * Persistent left navigation sidebar on desktop (lg+) and an accessible
 * slide-over drawer on mobile and tablet viewports.
 */
export function Sidebar({ mobileOpen, onCloseMobile }: SidebarProps) {
  useEffect(() => {
    if (!mobileOpen) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onCloseMobile()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [mobileOpen, onCloseMobile])

  return (
    <>
      <aside
        aria-label="Primary sidebar"
        className="hidden lg:sticky lg:top-0 lg:flex lg:h-dvh lg:w-64 lg:shrink-0 lg:flex-col lg:border-r lg:border-slate-200"
      >
        <SidebarContent />
      </aside>

      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 flex lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          <div
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-[1px]"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <aside
            id="mobile-sidebar"
            className="relative z-50 flex h-full w-72 max-w-[85vw] flex-col border-r border-slate-200 bg-white shadow-xl"
          >
            <SidebarContent onNavigate={onCloseMobile} />
          </aside>
        </div>
      )}
    </>
  )
}
