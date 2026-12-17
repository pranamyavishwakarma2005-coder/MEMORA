import { LayoutDashboard } from 'lucide-react'
import { ModulePlaceholder } from '../components/common/ModulePlaceholder'
import { PageHeader } from '../components/common/PageHeader'

/** Placeholder route for the main business Dashboard (/dashboard). */
export function DashboardPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        badge="Dashboard"
        title="Business Dashboard"
        description="Central daily snapshot of active work, customer follow-ups, and key workspace activity across any business category."
      />

      <ModulePlaceholder
        title="Dashboard Overview Shell"
        subtitle="Adaptable summary space"
        summary="This page is reserved for your live business summary once data models and storage are added. Widgets here will adapt automatically to the selected business category instead of hardcoding one trade."
        icon={<LayoutDashboard className="h-5 w-5" aria-hidden="true" />}
        plannedScope={[
          'Daily active records and due-today summary cards',
          'Upcoming customer reminders and follow-ups',
          'Quick-entry shortcuts tailored to workspace fields',
        ]}
      />
    </div>
  )
}
