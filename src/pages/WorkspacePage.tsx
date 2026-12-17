import { useState } from 'react'
import { AlertTriangle, ArrowLeft, Layers } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import {
  BusinessProfileForm,
  type BusinessProfileFormValues,
} from '../components/business/BusinessProfileForm'
import { CategoryDetailsPreview } from '../components/business/CategoryDetailsPreview'
import { CategorySelectorGrid } from '../components/business/CategorySelectorGrid'
import { WorkspaceSetupSummary } from '../components/business/WorkspaceSetupSummary'
import { Card } from '../components/common/Card'
import { PageHeader } from '../components/common/PageHeader'
import { BUSINESS_CATEGORY_TEMPLATES } from '../config/businessCategories.config'
import { useBusinessConfig } from '../hooks/useBusinessConfig'
import type { BusinessCategoryId } from '../types/business.types'

/**
 * Business workspace entry route ("/workspace") managing initial category
 * selection and profile setup, configured workspace summary, and profile edits.
 */
export function WorkspacePage() {
  const navigate = useNavigate()
  const {
    config,
    isLoading,
    storageWarning,
    applyCategoryTemplate,
    updateProfile,
    resetConfig,
  } = useBusinessConfig()

  const [selectedCategoryId, setSelectedCategoryId] =
    useState<BusinessCategoryId | null>(
      () => config?.profile.categoryId ?? null,
    )
  const [isEditingProfile, setIsEditingProfile] = useState(false)

  const isWorkspaceConfigured = Boolean(config && config.metadata.isConfigured)
  const activeCategoryId =
    selectedCategoryId ?? config?.profile.categoryId ?? null
  const selectedCategoryTemplate = activeCategoryId
    ? BUSINESS_CATEGORY_TEMPLATES[activeCategoryId]
    : null

  const handleCreateWorkspace = (values: BusinessProfileFormValues) => {
    if (!activeCategoryId) return

    applyCategoryTemplate(activeCategoryId, values.businessName)
    updateProfile({
      ownerName: values.ownerName,
      phone: values.phone,
      city: values.city,
      state: values.state,
    })
    setIsEditingProfile(false)
  }

  const handleUpdateProfile = (values: BusinessProfileFormValues) => {
    updateProfile({
      businessName: values.businessName,
      ownerName: values.ownerName,
      phone: values.phone,
      city: values.city,
      state: values.state,
    })
    setIsEditingProfile(false)
  }

  const handleResetWorkspace = () => {
    resetConfig()
    setSelectedCategoryId(null)
    setIsEditingProfile(false)
  }

  if (isLoading) {
    return (
      <div className="space-y-6">
        <PageHeader
          badge="Workspace"
          title="Loading Workspace"
          description="Checking your saved business configuration."
        />
        <Card title="Loading" subtitle="Preparing workspace state...">
          <p className="text-sm text-slate-600">Please wait a moment.</p>
        </Card>
      </div>
    )
  }

  const headerMeta = isWorkspaceConfigured
    ? isEditingProfile
      ? {
          badge: 'Edit Profile',
          title: 'Edit Business Profile',
          description:
            'Update your business contact and location details without altering your selected category, custom fields, or record types.',
        }
      : {
          badge: 'Active Workspace',
          title: 'Business Workspace',
          description:
            'Review your active business configuration, terminology, customer fields, and record workflows.',
        }
    : {
        badge: 'Business Setup',
        title: 'Set Up Your Business Workspace',
        description:
          'Choose the category that best matches your business, preview its starter structure, and save your workspace profile.',
      }

  return (
    <div className="space-y-6">
      <PageHeader
        badge={headerMeta.badge}
        title={headerMeta.title}
        description={headerMeta.description}
        actions={
          isWorkspaceConfigured && isEditingProfile ? (
            <button
              type="button"
              onClick={() => setIsEditingProfile(false)}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-600"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Back to Summary
            </button>
          ) : (
            <Link
              to="/"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-600"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Back to Overview
            </Link>
          )
        }
      />

      {storageWarning && (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900"
        >
          <AlertTriangle
            className="mt-0.5 h-4 w-4 shrink-0 text-amber-600"
            aria-hidden="true"
          />
          <div>
            <p className="font-semibold">Browser storage notice</p>
            <p className="mt-0.5 text-xs text-amber-800">{storageWarning}</p>
          </div>
        </div>
      )}

      {isWorkspaceConfigured && config ? (
        isEditingProfile ? (
          <div className="mx-auto max-w-2xl">
            <BusinessProfileForm
              key={config.profile.id}
              initialValues={config.profile}
              categoryId={config.profile.categoryId}
              submitLabel="Save Profile Changes"
              onSubmit={handleUpdateProfile}
            />
          </div>
        ) : (
          <WorkspaceSetupSummary
            configuration={config}
            onEditProfile={() => setIsEditingProfile(true)}
            onOpenSettings={() => navigate('/settings')}
            onOpenDashboard={() => navigate('/dashboard')}
            onResetWorkspace={handleResetWorkspace}
          />
        )
      ) : (
        <div className="space-y-6">
          <Card
            title="1. Choose Your Business Category"
            subtitle="Select a starter template to pre-configure terminology, customer fields, and record workflows."
          >
            <CategorySelectorGrid
              selectedCategoryId={activeCategoryId}
              onSelect={setSelectedCategoryId}
            />
          </Card>

          <div className="grid items-start gap-6 lg:grid-cols-12">
            <div className="lg:col-span-6">
              {selectedCategoryTemplate ? (
                <CategoryDetailsPreview category={selectedCategoryTemplate} />
              ) : (
                <Card
                  title="Category Preview"
                  subtitle="Select any business category above to inspect its preset"
                  icon={<Layers className="h-5 w-5" aria-hidden="true" />}
                >
                  <p className="text-sm leading-relaxed text-slate-600">
                    Once you select a category, MEMORA will show its default
                    customer labels, record types, workflow statuses, and
                    starter fields here before you create your workspace.
                  </p>
                </Card>
              )}
            </div>

            <div className="lg:col-span-6">
              <BusinessProfileForm
                initialValues={config?.profile}
                categoryId={activeCategoryId ?? undefined}
                submitLabel="Create Business Workspace"
                onSubmit={handleCreateWorkspace}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
