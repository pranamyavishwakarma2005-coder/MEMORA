import { Users } from 'lucide-react'
import { ModulePlaceholder } from '../components/common/ModulePlaceholder'
import { PageHeader } from '../components/common/PageHeader'

/** Placeholder route for Customers (/customers). */
export function CustomersPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        badge="Customers"
        title="Customers"
        description="Shared customer memory directory storing contact details, visit history, preferences, and category-specific attributes."
      />

      <ModulePlaceholder
        title="Customer Directory Shell"
        subtitle="Shared profiles with configurable fields"
        summary="This section will hold searchable customer profiles and interaction history. Core contact fields stay shared across all businesses, while extra fields adapt to each shop or service type."
        icon={<Users className="h-5 w-5" aria-hidden="true" />}
        plannedScope={[
          'Searchable customer list and detail view',
          'Configurable customer attributes per business category',
          'Linked timeline of past records and reminders',
        ]}
      />
    </div>
  )
}
