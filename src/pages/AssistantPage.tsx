import { Brain } from 'lucide-react'
import { ModulePlaceholder } from '../components/common/ModulePlaceholder'
import { PageHeader } from '../components/common/PageHeader'

/** Placeholder route for Memory Assistant (/assistant). */
export function AssistantPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        badge="Memory Assistant"
        title="Memory Assistant"
        description="Reserved space for future natural-language search and recall over your workspace records, customers, and reminders."
      />

      <ModulePlaceholder
        title="Memory Assistant Shell"
        subtitle="No AI provider or backend connected yet"
        summary="This route is prepared as part of the application shell. In a much later checkpoint, it will help query structured business memory after database persistence is in place."
        icon={<Brain className="h-5 w-5" aria-hidden="true" />}
        statusNote="Placeholder Only · No AI Connected"
        plannedScope={[
          'Structured recall across saved customers and records',
          'Quick lookup prompts grounded in real workspace data',
          'Explicit privacy and permission boundaries',
        ]}
      />
    </div>
  )
}
