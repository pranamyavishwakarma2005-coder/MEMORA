import type { ReactNode } from 'react'
import { Badge } from './Badge'

interface PageHeaderProps {
  title: string
  description: string
  badge?: string
  actions?: ReactNode
}

/** Consistent top header block used across routed pages inside the app shell. */
export function PageHeader({
  title,
  description,
  badge,
  actions,
}: PageHeaderProps) {
  return (
    <div className="flex flex-col gap-4 border-b border-slate-200 pb-6 sm:flex-row sm:items-end sm:justify-between">
      <div className="space-y-2">
        {badge && <Badge variant="purple">{badge}</Badge>}
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          {title}
        </h1>
        <p className="max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
          {description}
        </p>
      </div>
      {actions && <div className="shrink-0">{actions}</div>}
    </div>
  )
}
