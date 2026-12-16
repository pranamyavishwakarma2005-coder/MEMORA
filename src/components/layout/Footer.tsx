import { APP_CONFIG } from '../../config/app.config'

/** Shared application footer rendered across MainLayout pages. */
export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-2 px-4 py-5 text-sm text-slate-500 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <p>
          <span className="font-semibold text-slate-700">{APP_CONFIG.name}</span>{' '}
          — {APP_CONFIG.tagline}
        </p>
        <p className="text-xs text-slate-400">{APP_CONFIG.checkpointLabel}</p>
      </div>
    </footer>
  )
}
