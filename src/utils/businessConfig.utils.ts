import { BUSINESS_CATEGORY_TEMPLATES } from '../config/businessCategories.config'
import type {
  BusinessCategoryId,
  BusinessConfiguration,
  BusinessProfile,
  ConfigurableField,
  FieldDataType,
  RecordStatusDefinition,
  RecordTypeDefinition,
} from '../types/business.types'

export const BUSINESS_CONFIG_SCHEMA_VERSION = 1

const VALID_FIELD_TYPES: readonly FieldDataType[] = [
  'text',
  'textarea',
  'number',
  'currency',
  'date',
  'phone',
  'select',
  'boolean',
]

const MACHINE_KEY_PATTERN = /^[a-z0-9]+(?:_[a-z0-9]+)*$/
const INDIAN_MOBILE_PATTERN = /^(?:\+?91|0)?[6-9]\d{9}$/
const INDIAN_LANDLINE_PATTERN = /^0\d{9,10}$/

export interface ValidationResult<TField extends string> {
  isValid: boolean
  errors: Partial<Record<TField, string>>
}

export type BusinessProfileErrorKey = 'businessName' | 'categoryId' | 'phone'
export type ConfigurableFieldErrorKey = 'label' | 'key' | 'type' | 'options'

/** Type guard verifying whether a string matches a supported BusinessCategoryId. */
export function isValidBusinessCategoryId(
  value: string,
): value is BusinessCategoryId {
  return Object.hasOwn(BUSINESS_CATEGORY_TEMPLATES, value)
}

/** Generates a stable, unique identifier with an entity prefix. */
export function generateConfigId(prefix: string): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return `${prefix}_${crypto.randomUUID()}`
  }
  const timestamp = Date.now().toString(36)
  const randomPart = Math.random().toString(36).slice(2, 8)
  return `${prefix}_${timestamp}_${randomPart}`
}

function cloneField(field: ConfigurableField): ConfigurableField {
  return {
    ...field,
    options: field.options ? [...field.options] : undefined,
  }
}

function cloneStatus(status: RecordStatusDefinition): RecordStatusDefinition {
  return { ...status }
}

function cloneRecordType(
  recordType: RecordTypeDefinition,
): RecordTypeDefinition {
  return {
    ...recordType,
    statuses: recordType.statuses.map(cloneStatus),
    fields: recordType.fields.map(cloneField),
  }
}

/**
 * Creates a fresh, editable BusinessConfiguration by deep-cloning a read-only
 * category template so workspace edits never mutate BUSINESS_CATEGORY_TEMPLATES.
 */
export function createConfigFromCategory(
  categoryId: BusinessCategoryId,
  businessName?: string,
): BusinessConfiguration {
  const template = BUSINESS_CATEGORY_TEMPLATES[categoryId]
  if (!template) {
    throw new Error(`Unknown business category template: "${categoryId}"`)
  }

  const trimmedName = businessName?.trim() ?? ''
  const nowIso = new Date().toISOString()

  return {
    profile: {
      id: generateConfigId('biz'),
      businessName: trimmedName,
      ownerName: '',
      phone: '',
      city: '',
      state: '',
      categoryId: template.id,
    },
    terminology: {
      ...template.defaultTerminology,
    },
    customerFields: template.defaultCustomerFields.map(cloneField),
    recordTypes: template.defaultRecordTypes.map(cloneRecordType),
    metadata: {
      isConfigured: trimmedName.length > 0,
      schemaVersion: BUSINESS_CONFIG_SCHEMA_VERSION,
      createdAt: nowIso,
      updatedAt: nowIso,
    },
  }
}

/**
 * Converts a human-readable field label into a safe snake_case machine key.
 * Optionally appends a numeric suffix when existingKeys already contain the slug.
 */
export function slugifyFieldKey(
  label: string,
  existingKeys: readonly string[] = [],
): string {
  const baseSlug = label
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '')

  const normalizedBase = baseSlug.length > 0 ? baseSlug : 'custom_field'

  if (existingKeys.length === 0 || !existingKeys.includes(normalizedBase)) {
    return normalizedBase
  }

  let suffix = 2
  while (existingKeys.includes(`${normalizedBase}_${suffix}`)) {
    suffix += 1
  }
  return `${normalizedBase}_${suffix}`
}

/** Removes spaces, hyphens, and parentheses from phone inputs before validation. */
export function normalizePhoneInput(phone: string): string {
  return phone.trim().replace(/[\s()-]/g, '')
}

/**
 * Validates a business profile, requiring businessName and a valid categoryId,
 * and checking Indian mobile/landline formatting when a phone number is provided.
 */
export function validateBusinessProfile(
  profile: Partial<BusinessProfile>,
): ValidationResult<BusinessProfileErrorKey> {
  const errors: Partial<Record<BusinessProfileErrorKey, string>> = {}

  const businessName = profile.businessName?.trim() ?? ''
  if (businessName.length === 0) {
    errors.businessName = 'Business name is required.'
  } else if (businessName.length < 2) {
    errors.businessName = 'Business name must be at least 2 characters.'
  } else if (businessName.length > 100) {
    errors.businessName = 'Business name must be 100 characters or fewer.'
  }

  if (!profile.categoryId || !isValidBusinessCategoryId(profile.categoryId)) {
    errors.categoryId = 'Please select a valid business category.'
  }

  const rawPhone = profile.phone?.trim() ?? ''
  if (rawPhone.length > 0) {
    const normalizedPhone = normalizePhoneInput(rawPhone)
    const isValidIndianNumber =
      INDIAN_MOBILE_PATTERN.test(normalizedPhone) ||
      INDIAN_LANDLINE_PATTERN.test(normalizedPhone)

    if (!isValidIndianNumber) {
      errors.phone =
        'Enter a valid Indian mobile or landline number (e.g. 9876543210 or +91 98765 43210).'
    }
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  }
}

/**
 * Validates a configurable field definition, ensuring label, safe key, valid type,
 * and non-empty options whenever type is 'select'.
 */
export function validateConfigurableField(
  field: Partial<ConfigurableField>,
  existingKeys: readonly string[] = [],
): ValidationResult<ConfigurableFieldErrorKey> {
  const errors: Partial<Record<ConfigurableFieldErrorKey, string>> = {}

  const label = field.label?.trim() ?? ''
  if (label.length === 0) {
    errors.label = 'Field label is required.'
  } else if (label.length > 60) {
    errors.label = 'Field label must be 60 characters or fewer.'
  }

  const key = field.key?.trim() ?? ''
  if (key.length === 0) {
    errors.key = 'Field key is required.'
  } else if (!MACHINE_KEY_PATTERN.test(key)) {
    errors.key =
      'Field key must use lowercase letters, numbers, and underscores only.'
  } else if (existingKeys.includes(key)) {
    errors.key = `A field with key "${key}" already exists.`
  }

  if (!field.type || !VALID_FIELD_TYPES.includes(field.type)) {
    errors.type = 'Please select a valid field data type.'
  }

  if (field.type === 'select') {
    const cleanedOptions = (field.options ?? [])
      .map((option) => option.trim())
      .filter((option) => option.length > 0)

    if (cleanedOptions.length === 0) {
      errors.options = 'Select fields must include at least one non-empty option.'
    }
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  }
}
