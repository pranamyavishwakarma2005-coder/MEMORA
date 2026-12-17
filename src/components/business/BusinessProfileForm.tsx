import { useId, useState, type FormEvent } from 'react'
import { AlertCircle, Building2 } from 'lucide-react'
import type {
  BusinessCategoryId,
  BusinessProfile,
} from '../../types/business.types'
import {
  validateBusinessProfile,
  type BusinessProfileErrorKey,
} from '../../utils/businessConfig.utils'
import { Card } from '../common/Card'

export interface BusinessProfileFormValues {
  businessName: string
  ownerName: string
  phone: string
  city: string
  state: string
}

interface BusinessProfileFormProps {
  initialValues?: Partial<BusinessProfile>
  categoryId?: BusinessCategoryId
  onSubmit: (values: BusinessProfileFormValues) => void
  submitLabel?: string
  isSubmitting?: boolean
  disabled?: boolean
}

const INPUT_BASE_CLASS =
  'mt-1.5 block w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:outline-none focus:ring-2'

function getInputClass(hasError: boolean): string {
  return [
    INPUT_BASE_CLASS,
    hasError
      ? 'border-red-300 focus:border-red-500 focus:ring-red-200'
      : 'border-slate-300 focus:border-purple-600 focus:ring-purple-200',
  ].join(' ')
}

/**
 * Reusable controlled form for capturing and validating MEMORA business
 * profile details via validateBusinessProfile() without coupling to Context.
 */
export function BusinessProfileForm({
  initialValues,
  categoryId,
  onSubmit,
  submitLabel = 'Save Workspace Profile',
  isSubmitting = false,
  disabled = false,
}: BusinessProfileFormProps) {
  const baseId = useId()

  const [values, setValues] = useState<BusinessProfileFormValues>(() => ({
    businessName: initialValues?.businessName ?? '',
    ownerName: initialValues?.ownerName ?? '',
    phone: initialValues?.phone ?? '',
    city: initialValues?.city ?? '',
    state: initialValues?.state ?? '',
  }))

  const [errors, setErrors] = useState<
    Partial<Record<BusinessProfileErrorKey, string>>
  >({})

  const activeCategoryId = categoryId ?? initialValues?.categoryId
  const isFormDisabled = disabled || isSubmitting

  const updateField = (
    field: keyof BusinessProfileFormValues,
    value: string,
    errorKey?: BusinessProfileErrorKey,
  ) => {
    setValues((prev) => ({ ...prev, [field]: value }))
    if (errorKey && errors[errorKey]) {
      setErrors((prev) => ({ ...prev, [errorKey]: undefined }))
    }
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const validation = validateBusinessProfile({
      businessName: values.businessName,
      ownerName: values.ownerName,
      phone: values.phone,
      city: values.city,
      state: values.state,
      categoryId: activeCategoryId,
    })

    if (!validation.isValid) {
      setErrors(validation.errors)
      return
    }

    setErrors({})
    onSubmit({
      businessName: values.businessName.trim(),
      ownerName: values.ownerName.trim(),
      phone: values.phone.trim(),
      city: values.city.trim(),
      state: values.state.trim(),
    })
  }

  const businessNameId = `${baseId}-business-name`
  const businessNameErrorId = `${baseId}-business-name-error`
  const ownerNameId = `${baseId}-owner-name`
  const phoneId = `${baseId}-phone`
  const phoneErrorId = `${baseId}-phone-error`
  const cityId = `${baseId}-city`
  const stateId = `${baseId}-state`

  return (
    <Card
      title="Business Profile Details"
      subtitle="Enter your shop or service details to personalize your workspace."
      icon={<Building2 className="h-5 w-5" aria-hidden="true" />}
    >
      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        {errors.categoryId && (
          <div
            role="alert"
            className="flex items-start gap-2.5 rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm text-red-700"
          >
            <AlertCircle
              className="mt-0.5 h-4 w-4 shrink-0"
              aria-hidden="true"
            />
            <span>{errors.categoryId}</span>
          </div>
        )}

        <div>
          <label
            htmlFor={businessNameId}
            className="block text-sm font-medium text-slate-800"
          >
            Business Name <span className="text-red-600">*</span>
          </label>
          <input
            id={businessNameId}
            name="businessName"
            type="text"
            required
            autoComplete="organization"
            disabled={isFormDisabled}
            value={values.businessName}
            onChange={(event) =>
              updateField('businessName', event.target.value, 'businessName')
            }
            placeholder="e.g. Annapurna Kirana Store"
            aria-invalid={Boolean(errors.businessName)}
            aria-describedby={
              errors.businessName ? businessNameErrorId : undefined
            }
            className={getInputClass(Boolean(errors.businessName))}
          />
          {errors.businessName && (
            <p
              id={businessNameErrorId}
              className="mt-1.5 text-xs font-medium text-red-600"
            >
              {errors.businessName}
            </p>
          )}
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor={ownerNameId}
              className="block text-sm font-medium text-slate-800"
            >
              Owner Name{' '}
              <span className="text-xs font-normal text-slate-500">
                (optional)
              </span>
            </label>
            <input
              id={ownerNameId}
              name="ownerName"
              type="text"
              autoComplete="name"
              disabled={isFormDisabled}
              value={values.ownerName}
              onChange={(event) =>
                updateField('ownerName', event.target.value)
              }
              placeholder="e.g. Rajesh Sharma"
              className={getInputClass(false)}
            />
          </div>

          <div>
            <label
              htmlFor={phoneId}
              className="block text-sm font-medium text-slate-800"
            >
              Phone Number{' '}
              <span className="text-xs font-normal text-slate-500">
                (optional)
              </span>
            </label>
            <input
              id={phoneId}
              name="phone"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              disabled={isFormDisabled}
              value={values.phone}
              onChange={(event) =>
                updateField('phone', event.target.value, 'phone')
              }
              placeholder="e.g. +91 98765 43210"
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={errors.phone ? phoneErrorId : undefined}
              className={getInputClass(Boolean(errors.phone))}
            />
            {errors.phone && (
              <p
                id={phoneErrorId}
                className="mt-1.5 text-xs font-medium text-red-600"
              >
                {errors.phone}
              </p>
            )}
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor={cityId}
              className="block text-sm font-medium text-slate-800"
            >
              City{' '}
              <span className="text-xs font-normal text-slate-500">
                (optional)
              </span>
            </label>
            <input
              id={cityId}
              name="city"
              type="text"
              autoComplete="address-level2"
              disabled={isFormDisabled}
              value={values.city}
              onChange={(event) => updateField('city', event.target.value)}
              placeholder="e.g. Pune"
              className={getInputClass(false)}
            />
          </div>

          <div>
            <label
              htmlFor={stateId}
              className="block text-sm font-medium text-slate-800"
            >
              State{' '}
              <span className="text-xs font-normal text-slate-500">
                (optional)
              </span>
            </label>
            <input
              id={stateId}
              name="state"
              type="text"
              autoComplete="address-level1"
              disabled={isFormDisabled}
              value={values.state}
              onChange={(event) => updateField('state', event.target.value)}
              placeholder="e.g. Maharashtra"
              className={getInputClass(false)}
            />
          </div>
        </div>

        <div className="flex items-center justify-end border-t border-slate-200 pt-4">
          <button
            type="submit"
            disabled={isFormDisabled}
            className="inline-flex items-center justify-center rounded-lg bg-purple-600 px-5 py-2.5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-purple-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-600 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSubmitting ? 'Saving...' : submitLabel}
          </button>
        </div>
      </form>
    </Card>
  )
}
