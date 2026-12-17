import { Settings } from 'lucide-react'
import { ModulePlaceholder } from '../components/common/ModulePlaceholder'
import { PageHeader } from '../components/common/PageHeader'

/** Placeholder route for Settings (/settings). */
export function SettingsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        badge="Settings"
        title="Workspace Settings"
        description="Configuration hub for business identity, category selection, terminology preferences, and custom fields."
      />

      <ModulePlaceholder
        title="Settings & Adaptability Shell"
        subtitle="Where MEMORA adapts to each business"
        summary="This page will eventually let each business define its name, category template, and custom fields without modifying application code."
        icon={<Settings className="h-5 w-5" aria-hidden="true" />}
        plannedScope={[
          'Business workspace name and profile configuration',
          'Category selection and custom field builder',
          'Future account, backup, and notification preferences',
        ]}
      />
    </div>
  )
}
