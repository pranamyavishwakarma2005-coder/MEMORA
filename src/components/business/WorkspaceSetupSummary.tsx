import { useState } from 'react'
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  ClipboardList,
  LayoutDashboard,
  MapPin,
  Pencil,
  Phone,
  RotateCcw,
  Settings,
  Store,
  Tags,
  User,
  Users,
} from 'lucide-react'
import { BUSINESS_CATEGORY_TEMPLATES } from '../../config/businessCategories.config'
import type {
  BusinessConfiguration,
  StatusBadgeTone,
} from '../../types/business.types'
import { Badge } from '../common/Badge'
import { Card } from '../common/Card'

interface WorkspaceSetupSummaryProps {
  configuration: BusinessConfiguration
  onEditProfile: () => void
  onOpenSettings: () => void
  onOpenDashboard: () => void
  onResetWorkspace: () => void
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
 * Displays the active BusinessConfiguration summary, terminology, customer
 * field count, record types with statuses, and guarded workspace actions.
 */
export function WorkspaceSetupSummary({
  configuration,
  onEditProfile,
  onOpenSettings,
  onOpenDashboard,
  onResetWorkspace,
}: WorkspaceSetupSummaryProps) {
  const [confirmingReset, setConfirmingReset] = useState(false)

  const { profile, terminology, customerFields, recordTypes, metadata } =
    configuration
  const categoryTemplate = BUSINESS_CATEGORY_TEMPLATES[profile.categoryId]
  const locationParts = [profile.city?.trim(), profile.state?.trim()].filter(
    (part): part is string => Boolean(part && part.length > 0),
  )
  const formattedLocation = locationParts.join(', ')
  const ownerName = profile.ownerName?.trim()
  const phone = profile.phone?.trim()
  const hasOptionalContactInfo = Boolean(
    ownerName || phone || formattedLocation,
  )

  return (
    <div className="space-y-6">
      <Card
        title={profile.businessName || 'Untitled Business Workspace'}
        subtitle={categoryTemplate.name}
        icon={<Store className="h-5 w-5" aria-hidden="true" />}
      >
        <div className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant={metadata.isConfigured ? 'emerald' : 'purple'}>
                <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                {metadata.isConfigured ? 'Workspace Active' : 'Draft Workspace'}
              </Badge>
              <Badge variant="purple">{categoryTemplate.name}</Badge>
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={onEditProfile}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-600"
              >
                <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                Edit Profile
              </button>
              <button
                type="button"
                onClick={onOpenSettings}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-600"
              >
                <Settings className="h-3.5 w-3.5" aria-hidden="true" />
                Open Settings
              </button>
              <button
                type="button"
                onClick={onOpenDashboard}
                className="inline-flex items-center gap-1.5 rounded-lg bg-purple-600 px-3.5 py-1.5 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-purple-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-600"
              >
                <LayoutDashboard className="h-3.5 w-3.5" aria-hidden="true" />
                Open Dashboard
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>

          {hasOptionalContactInfo && (
            <dl className="grid gap-3 rounded-lg border border-slate-200 bg-slate-50/70 p-4 sm:grid-cols-3">
              {ownerName && (
                <div className="flex items-start gap-2.5">
                  <User
                    className="mt-0.5 h-4 w-4 shrink-0 text-purple-600"
                    aria-hidden="true"
                  />
                  <div className="min-w-0">
                    <dt className="text-xs text-slate-500">Owner</dt>
                    <dd className="truncate text-sm font-medium text-slate-900">
                      {ownerName}
                    </dd>
                  </div>
                </div>
              )}

              {phone && (
                <div className="flex items-start gap-2.5">
                  <Phone
                    className="mt-0.5 h-4 w-4 shrink-0 text-purple-600"
                    aria-hidden="true"
                  />
                  <div className="min-w-0">
                    <dt className="text-xs text-slate-500">Phone</dt>
                    <dd className="truncate text-sm font-medium text-slate-900">
                      {phone}
                    </dd>
                  </div>
                </div>
              )}

              {formattedLocation && (
                <div className="flex items-start gap-2.5">
                  <MapPin
                    className="mt-0.5 h-4 w-4 shrink-0 text-purple-600"
                    aria-hidden="true"
                  />
                  <div className="min-w-0">
                    <dt className="text-xs text-slate-500">Location</dt>
                    <dd className="truncate text-sm font-medium text-slate-900">
                      {formattedLocation}
                    </dd>
                  </div>
                </div>
              )}
            </dl>
          )}

          <div className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-lg border border-slate-200 bg-white p-4">
              <div className="flex items-center gap-2 text-xs font-semibold tracking-wide text-slate-500 uppercase">
                <Tags className="h-3.5 w-3.5 text-purple-600" aria-hidden="true" />
                <span>Customer Terminology</span>
              </div>
              <p className="mt-2 text-sm font-semibold text-slate-900">
                {terminology.customerSingular} / {terminology.customerPlural}
              </p>
            </div>

            <div className="rounded-lg border border-slate-200 bg-white p-4">
              <div className="flex items-center gap-2 text-xs font-semibold tracking-wide text-slate-500 uppercase">
                <ClipboardList
                  className="h-3.5 w-3.5 text-purple-600"
                  aria-hidden="true"
                />
                <span>Record Terminology</span>
              </div>
              <p className="mt-2 text-sm font-semibold text-slate-900">
                {terminology.recordSingular} / {terminology.recordPlural}
              </p>
            </div>

            <div className="rounded-lg border border-slate-200 bg-white p-4">
              <div className="flex items-center gap-2 text-xs font-semibold tracking-wide text-slate-500 uppercase">
                <Users className="h-3.5 w-3.5 text-purple-600" aria-hidden="true" />
                <span>Customer Fields</span>
              </div>
              <p className="mt-2 text-sm font-semibold text-slate-900">
                {customerFields.length}{' '}
                {customerFields.length === 1
                  ? 'configured field'
                  : 'configured fields'}
              </p>
            </div>
          </div>
        </div>
      </Card>

      <Card
        title={`Configured ${terminology.recordPlural}`}
        subtitle="Active record types and workflow statuses for this workspace"
        icon={<ClipboardList className="h-5 w-5" aria-hidden="true" />}
      >
        {recordTypes.length === 0 ? (
          <p className="text-sm text-slate-600">
            No record types are currently configured. You can add one in
            Settings.
          </p>
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            {recordTypes.map((recordType) => (
              <div
                key={recordType.id}
                className="rounded-lg border border-slate-200 bg-slate-50/50 p-4"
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
        )}
      </Card>

      <Card
        title="Workspace Reset"
        subtitle="Clear the current setup and start fresh with another business category"
      >
        {!confirmingReset ? (
          <div className="flex flex-wrap items-center justify-between gap-4">
            <p className="text-sm text-slate-600">
              Need to switch business categories or re-run initial setup? You
              can reset your workspace configuration here.
            </p>
            <button
              type="button"
              onClick={() => setConfirmingReset(true)}
              className="inline-flex items-center gap-2 rounded-lg border border-red-200 bg-white px-3.5 py-2 text-sm font-semibold text-red-700 transition-colors hover:bg-red-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              Reset Workspace
            </button>
          </div>
        ) : (
          <div
            role="alertdialog"
            aria-labelledby="reset-workspace-confirm-title"
            className="flex flex-col gap-4 rounded-lg border border-red-200 bg-red-50 p-4 sm:flex-row sm:items-center sm:justify-between"
          >
            <div className="flex items-start gap-3">
              <AlertTriangle
                className="mt-0.5 h-5 w-5 shrink-0 text-red-600"
                aria-hidden="true"
              />
              <div>
                <p
                  id="reset-workspace-confirm-title"
                  className="text-sm font-semibold text-red-900"
                >
                  Confirm workspace reset?
                </p>
                <p className="mt-0.5 text-xs leading-relaxed text-red-700">
                  This removes your saved business profile, custom terminology,
                  and field setup so you can configure a new workspace.
                </p>
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={() => setConfirmingReset(false)}
                className="rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-600"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  setConfirmingReset(false)
                  onResetWorkspace()
                }}
                className="rounded-lg bg-red-600 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-red-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600"
              >
                Yes, Reset Workspace
              </button>
            </div>
          </div>
        )}
      </Card>
    </div>
  )
}
