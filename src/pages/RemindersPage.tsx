import { Bell } from 'lucide-react'
import { ModulePlaceholder } from '../components/common/ModulePlaceholder'
import { PageHeader } from '../components/common/PageHeader'

/** Placeholder route for Reminders (/reminders). */
export function RemindersPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        badge="Reminders"
        title="Reminders"
        description="Scheduled follow-ups, delivery or pickup dates, service check-ins, and payment or renewal reminders."
      />

      <ModulePlaceholder
        title="Reminders & Follow-ups Shell"
        subtitle="Time-sensitive business memory"
        summary="This module will organize upcoming and overdue follow-ups linked to customers and business records so important commitments are never forgotten."
        icon={<Bell className="h-5 w-5" aria-hidden="true" />}
        plannedScope={[
          'Due today, upcoming, and completed reminder views',
          'Links back to related customer and business records',
          'Configurable reminder templates per business workflow',
        ]}
      />
    </div>
  )
}
