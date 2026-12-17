import { Bell, ClipboardList, Layers, Tags, Users } from 'lucide-react'
import type {
  BusinessCategoryTemplate,
  StatusBadgeTone,
} from '../../types/business.types'
import { Badge } from '../common/Badge'
import { Card } from '../common/Card'

interface CategoryDetailsPreviewProps {
  category: BusinessCategoryTemplate
}

const STATUS_DOT_CLASSES: Record<StatusBadgeTone, string> = {
  neutral: 'bg-slate-400',
  purple: 'bg-purple-600',
  emerald: 'bg-emerald-600',
  amber: 'bg-amber-500',
}

function mapToneToBadgeVariant(
  tone: StatusBadgeTone,
): 'neutral' | 'purple' | 'emerald' {
  return tone === 'amber' ? 'neutral' : tone
}

/**
 * Displays a read-only preview of a BusinessCategoryTemplate's description,
 * default terminology, customer fields, and record types with workflow statuses.
 */
export function CategoryDetailsPreview({
  category,
}: CategoryDetailsPreviewProps) {
  const {
    name,
    tagline,
    description,
    defaultTerminology,
    defaultCustomerFields,
    defaultRecordTypes,
    suggestedReminderTopics,
  } = category

  return (
    <Card
      title={name}
      subtitle={tagline}
      icon={<Layers className="h-5 w-5" aria-hidden="true" />}
    >
      <div className="space-y-6">
        <div className="space-y-2">
          <Badge variant="purple">Category Preset Preview</Badge>
          <p className="text-sm leading-relaxed text-slate-600">{description}</p>
        </div>

        <div className="rounded-lg border border-slate-200 bg-slate-50/80 p-4">
          <div className="flex items-center gap-2 text-xs font-semibold tracking-wide text-slate-500 uppercase">
            <Tags className="h-3.5 w-3.5 text-purple-600" aria-hidden="true" />
            <span>Default Terminology</span>
          </div>
          <dl className="mt-3 grid gap-3 sm:grid-cols-2">
            <div className="rounded-lg border border-slate-200 bg-white px-3 py-2">
              <dt className="text-xs text-slate-500">Customer Labels</dt>
              <dd className="mt-0.5 text-sm font-semibold text-slate-900">
                {defaultTerminology.customerSingular} /{' '}
                {defaultTerminology.customerPlural}
              </dd>
            </div>
            <div className="rounded-lg border border-slate-200 bg-white px-3 py-2">
              <dt className="text-xs text-slate-500">Record Labels</dt>
              <dd className="mt-0.5 text-sm font-semibold text-slate-900">
                {defaultTerminology.recordSingular} /{' '}
                {defaultTerminology.recordPlural}
              </dd>
            </div>
          </dl>
        </div>

        <div className="space-y-3">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs font-semibold tracking-wide text-slate-500 uppercase">
              <Users className="h-3.5 w-3.5 text-purple-600" aria-hidden="true" />
              <span>
                Default {defaultTerminology.customerSingular} Fields
              </span>
            </div>
            <Badge variant="neutral">
              {defaultCustomerFields.length}{' '}
              {defaultCustomerFields.length === 1 ? 'field' : 'fields'}
            </Badge>
          </div>

          <ul className="space-y-2">
            {defaultCustomerFields.map((field) => (
              <li
                key={field.id}
                className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2.5"
              >
                <div className="min-w-0">
                  <p className="text-sm font-medium text-slate-900">
                    {field.label}
                  </p>
                  {field.helperText && (
                    <p className="text-xs text-slate-500">{field.helperText}</p>
                  )}
                </div>
                <div className="flex shrink-0 items-center gap-1.5">
                  <Badge variant="neutral">{field.type}</Badge>
                  {field.required && <Badge variant="purple">Required</Badge>}
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-3">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs font-semibold tracking-wide text-slate-500 uppercase">
              <ClipboardList
                className="h-3.5 w-3.5 text-purple-600"
                aria-hidden="true"
              />
              <span>Record Types &amp; Statuses</span>
            </div>
            <Badge variant="neutral">
              {defaultRecordTypes.length}{' '}
              {defaultRecordTypes.length === 1 ? 'type' : 'types'}
            </Badge>
          </div>

          <div className="space-y-3">
            {defaultRecordTypes.map((recordType) => (
              <div
                key={recordType.id}
                className="rounded-lg border border-slate-200 bg-white p-3.5"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <h3 className="text-sm font-semibold text-slate-900">
                      {recordType.singularLabel}
                    </h3>
                    <p className="mt-0.5 text-xs text-slate-600">
                      {recordType.description}
                    </p>
                  </div>
                  <Badge variant="neutral">
                    {recordType.fields.length}{' '}
                    {recordType.fields.length === 1 ? 'field' : 'fields'}
                  </Badge>
                </div>

                <div className="mt-3 flex flex-wrap items-center gap-1.5">
                  {recordType.statuses.map((status) => (
                    <Badge
                      key={status.id}
                      variant={mapToneToBadgeVariant(status.tone)}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${STATUS_DOT_CLASSES[status.tone]}`}
                        aria-hidden="true"
                      />
                      {status.label}
                    </Badge>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {suggestedReminderTopics && suggestedReminderTopics.length > 0 && (
          <div className="space-y-2 border-t border-slate-200 pt-4">
            <div className="flex items-center gap-2 text-xs font-semibold tracking-wide text-slate-500 uppercase">
              <Bell className="h-3.5 w-3.5 text-purple-600" aria-hidden="true" />
              <span>Suggested Reminder Topics</span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {suggestedReminderTopics.map((topic) => (
                <Badge key={topic} variant="neutral">
                  {topic}
                </Badge>
              ))}
            </div>
          </div>
        )}
      </div>
    </Card>
  )
}
