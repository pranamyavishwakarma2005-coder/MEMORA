import type { ReactNode } from 'react'
import { CheckCircle2 } from 'lucide-react'
import { Badge } from './Badge'
import { Card } from './Card'

interface ModulePlaceholderProps {
  title: string
  subtitle: string
  summary: string
  icon: ReactNode
  plannedScope: readonly string[]
  statusNote?: string
}

/**
 * Reusable placeholder surface for Checkpoint 1 navigation destinations.
 * Clearly communicates intended scope without fabricating backend data.
 */
export function ModulePlaceholder({
  title,
  subtitle,
  summary,
  icon,
  plannedScope,
  statusNote = 'Shell Route Ready · Backend & Workflows Pending',
}: ModulePlaceholderProps) {
  return (
    <div className="grid gap-6 lg:grid-cols-3">
      <Card
        title={title}
        subtitle={subtitle}
        icon={icon}
        className="lg:col-span-2"
      >
        <div className="space-y-4">
          <p className="text-sm leading-relaxed text-slate-600">{summary}</p>
          <div className="rounded-lg border border-dashed border-slate-200 bg-slate-50 p-4">
            <p className="text-xs font-semibold tracking-wide text-slate-500 uppercase">
              Current Checkpoint Status
            </p>
            <div className="mt-2 flex flex-wrap items-center gap-2">
              <Badge variant="neutral">{statusNote}</Badge>
            </div>
          </div>
        </div>
      </Card>

      <Card title="Planned Module Scope" subtitle="Designed for future checkpoints">
        <ul className="space-y-2.5">
          {plannedScope.map((item) => (
            <li
              key={item}
              className="flex items-start gap-2.5 text-sm text-slate-600"
            >
              <CheckCircle2
                className="mt-0.5 h-4 w-4 shrink-0 text-purple-600"
                aria-hidden="true"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </Card>
    </div>
  )
}
