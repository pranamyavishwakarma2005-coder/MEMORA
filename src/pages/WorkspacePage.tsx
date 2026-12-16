import { ArrowLeft, Compass } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Badge } from '../components/common/Badge'
import { Card } from '../components/common/Card'

/**
 * Minimal Checkpoint 0 route confirming nested layout routing.
 * Future checkpoints will introduce business configuration and modules here.
 */
export function WorkspacePage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <Badge variant="indigo">Checkpoint 0 Placeholder</Badge>
          <h1 className="mt-2 text-2xl font-bold tracking-tight text-slate-900">
            Workspace Shell
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            This route confirms multi-page navigation inside the shared layout.
          </p>
        </div>

        <Link
          to="/"
          className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Overview
        </Link>
      </div>

      <Card
        title="Ready for Checkpoint 1"
        subtitle="No backend, authentication, or industry modules connected yet"
        icon={<Compass className="h-5 w-5" aria-hidden="true" />}
      >
        <p className="text-sm leading-relaxed text-slate-600">
          Business-category configuration, domain models, and data persistence
          will be added incrementally in upcoming checkpoints on top of this
          verified routing and layout foundation.
        </p>
      </Card>
    </div>
  )
}
