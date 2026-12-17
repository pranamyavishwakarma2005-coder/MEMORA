import {
  ArrowRight,
  Blocks,
  FolderTree,
  SlidersHorizontal,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { Badge } from '../components/common/Badge'
import { Card } from '../components/common/Card'
import { APP_CONFIG } from '../config/app.config'

/** Entry overview page preserved at "/" inside the persistent application shell. */
export function HomePage() {
  return (
    <div className="space-y-8">
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-10">
        <div className="max-w-3xl space-y-4">
          <Badge variant="emerald">Application Shell Active</Badge>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            {APP_CONFIG.name}: {APP_CONFIG.tagline}
          </h1>
          <p className="text-base leading-relaxed text-slate-600 sm:text-lg">
            {APP_CONFIG.description}
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              to="/dashboard"
              className="inline-flex items-center gap-2 rounded-lg bg-purple-600 px-4 py-2.5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-purple-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-600"
            >
              Open Dashboard
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              to="/workspace"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-600"
            >
              Workspace Shell
            </Link>
          </div>
        </div>
      </section>

      <div className="grid gap-6 md:grid-cols-3">
        <Card
          title="Shared Core Architecture"
          subtitle="Built once, reused everywhere"
          icon={<Blocks className="h-5 w-5" aria-hidden="true" />}
        >
          <p className="text-sm leading-relaxed text-slate-600">
            Common business capabilities—records, customer memory, reminders,
            and layout primitives—live in shared modules without hardcoding
            assumptions for any single trade.
          </p>
        </Card>

        <Card
          title="Configurable Business Fields"
          subtitle="Adaptable by business category"
          icon={<SlidersHorizontal className="h-5 w-5" aria-hidden="true" />}
        >
          <p className="text-sm leading-relaxed text-slate-600">
            Each business category can layer custom fields and workflows on top
            of the same core schema, keeping the codebase clean as new retail
            and service types are introduced.
          </p>
        </Card>

        <Card
          title="Scalable Project Structure"
          subtitle="Modular TypeScript & React setup"
          icon={<FolderTree className="h-5 w-5" aria-hidden="true" />}
        >
          <p className="text-sm leading-relaxed text-slate-600">
            Dedicated folders separate routes, layouts, reusable UI components,
            configuration, types, hooks, and future data services so features grow
            predictably across checkpoints.
          </p>
        </Card>
      </div>
    </div>
  )
}
