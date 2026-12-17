import { ClipboardList } from 'lucide-react'
import { ModulePlaceholder } from '../components/common/ModulePlaceholder'
import { PageHeader } from '../components/common/PageHeader'

/** Placeholder route for Business Records (/records). */
export function RecordsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        badge="Business Records"
        title="Business Records"
        description="Flexible operational records—such as orders, service jobs, appointments, or credit entries—built on one configurable schema."
      />

      <ModulePlaceholder
        title="Business Records Shell"
        subtitle="Configurable record workflows"
        summary="This view will manage day-to-day operational entries using customizable fields, statuses, and notes so different retail and service businesses can track their work cleanly."
        icon={<ClipboardList className="h-5 w-5" aria-hidden="true" />}
        plannedScope={[
          'Configurable record types and custom field forms',
          'Status tracking and due-date filtering',
          'Customer-linked record history',
        ]}
      />
    </div>
  )
}
