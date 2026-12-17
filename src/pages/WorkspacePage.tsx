import { ArrowLeft, Compass } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Card } from '../components/common/Card'
import { PageHeader } from '../components/common/PageHeader'

/**
 * Preserved "/workspace" route adapted into the persistent SaaS application shell.
 * Acts as the entry point for future business workspace setup.
 */
export function WorkspacePage() {
  return (
    <div className="space-y-6">
      <PageHeader
        badge="Workspace Route"
        title="Workspace Shell"
        description="Preserved workspace entry route running inside the persistent MEMORA shell. Business profile and category configuration will live here in later checkpoints."
        actions={
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to Overview
          </Link>
        }
      />

      <Card
        title="Business Workspace Placeholder"
        subtitle="No backend, authentication, or category preset connected yet"
        icon={<Compass className="h-5 w-5" aria-hidden="true" />}
      >
        <p className="text-sm leading-relaxed text-slate-600">
          In upcoming checkpoints, this workspace area will allow a business to
          select its category, configure custom fields, and connect persistent
          storage without changing the surrounding shell layout.
        </p>
      </Card>
    </div>
  )
}
