import type {
  BusinessConfiguration,
  ConfigurableField,
  FieldDataType,
  RecordStatusDefinition,
  RecordTypeDefinition,
  StatusBadgeTone,
} from '../types/business.types'
import { isValidBusinessCategoryId } from '../utils/businessConfig.utils'

export const BUSINESS_CONFIG_STORAGE_KEY = 'memora.business_config.v1'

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

const VALID_STATUS_TONES: readonly StatusBadgeTone[] = [
  'neutral',
  'purple',
  'emerald',
  'amber',
]

export type BusinessConfigLoadResult =
  | { status: 'valid'; config: BusinessConfiguration }
  | { status: 'empty' }
  | { status: 'storage_unavailable'; error: string }
  | { status: 'invalid_json'; error: string }
  | { status: 'invalid_structure'; error: string }

type StorageLookup =
  | { available: true; storage: Storage }
  | { available: false; error: string }

function getSafeLocalStorage(): StorageLookup {
  if (typeof window === 'undefined') {
    return {
      available: false,
      error: 'Browser window is not available in this environment.',
    }
  }

  try {
    const storage = window.localStorage
    if (!storage || typeof storage.getItem !== 'function') {
      return {
        available: false,
        error: 'localStorage is not supported in this browser.',
      }
    }
    return { available: true, storage }
  } catch (error) {
    return {
      available: false,
      error:
        error instanceof Error
          ? error.message
          : 'Unable to access localStorage.',
    }
  }
}

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function isString(value: unknown): value is string {
  return typeof value === 'string'
}

function isOptionalString(value: unknown): boolean {
  return value === undefined || typeof value === 'string'
}

function isOptionalBoolean(value: unknown): boolean {
  return value === undefined || typeof value === 'boolean'
}

function isConfigurableField(value: unknown): value is ConfigurableField {
  if (!isPlainObject(value)) return false

  const hasValidType =
    isString(value.type) &&
    (VALID_FIELD_TYPES as readonly string[]).includes(value.type)

  const hasValidOptions =
    value.options === undefined ||
    (Array.isArray(value.options) && value.options.every(isString))

  return (
    isString(value.id) &&
    isString(value.key) &&
    isString(value.label) &&
    hasValidType &&
    typeof value.required === 'boolean' &&
    hasValidOptions &&
    isOptionalString(value.placeholder) &&
    isOptionalString(value.helperText) &&
    isOptionalString(value.unit) &&
    isOptionalBoolean(value.isSystemDefault)
  )
}

function isRecordStatusDefinition(
  value: unknown,
): value is RecordStatusDefinition {
  if (!isPlainObject(value)) return false

  const hasValidTone =
    isString(value.tone) &&
    (VALID_STATUS_TONES as readonly string[]).includes(value.tone)

  return (
    isString(value.id) &&
    isString(value.key) &&
    isString(value.label) &&
    hasValidTone &&
    isOptionalBoolean(value.isTerminal)
  )
}

function isRecordTypeDefinition(value: unknown): value is RecordTypeDefinition {
  if (!isPlainObject(value)) return false

  return (
    isString(value.id) &&
    isString(value.key) &&
    isString(value.singularLabel) &&
    isString(value.pluralLabel) &&
    isString(value.description) &&
    Array.isArray(value.statuses) &&
    value.statuses.every(isRecordStatusDefinition) &&
    Array.isArray(value.fields) &&
    value.fields.every(isConfigurableField)
  )
}

function isBusinessConfiguration(
  value: unknown,
): value is BusinessConfiguration {
  if (!isPlainObject(value)) return false

  const { profile, terminology, customerFields, recordTypes, metadata } = value

  if (!isPlainObject(profile)) return false
  if (
    !isString(profile.id) ||
    profile.id.length === 0 ||
    !isString(profile.businessName) ||
    !isString(profile.categoryId) ||
    !isValidBusinessCategoryId(profile.categoryId) ||
    !isOptionalString(profile.ownerName) ||
    !isOptionalString(profile.phone) ||
    !isOptionalString(profile.city) ||
    !isOptionalString(profile.state)
  ) {
    return false
  }

  if (!isPlainObject(terminology)) return false
  if (
    !isString(terminology.customerSingular) ||
    !isString(terminology.customerPlural) ||
    !isString(terminology.recordSingular) ||
    !isString(terminology.recordPlural)
  ) {
    return false
  }

  if (
    !Array.isArray(customerFields) ||
    !customerFields.every(isConfigurableField)
  ) {
    return false
  }

  if (!Array.isArray(recordTypes) || !recordTypes.every(isRecordTypeDefinition)) {
    return false
  }

  if (!isPlainObject(metadata)) return false
  if (
    typeof metadata.isConfigured !== 'boolean' ||
    typeof metadata.schemaVersion !== 'number' ||
    !Number.isFinite(metadata.schemaVersion) ||
    !isString(metadata.createdAt) ||
    !isString(metadata.updatedAt)
  ) {
    return false
  }

  return true
}

/**
 * Loads and validates the saved configuration while distinguishing between
 * unavailable storage, empty state, invalid JSON, and malformed structure.
 */
export function loadBusinessConfigWithStatus(): BusinessConfigLoadResult {
  const storageLookup = getSafeLocalStorage()
  if (!storageLookup.available) {
    return { status: 'storage_unavailable', error: storageLookup.error }
  }

  let rawValue: string | null
  try {
    rawValue = storageLookup.storage.getItem(BUSINESS_CONFIG_STORAGE_KEY)
  } catch (error) {
    return {
      status: 'storage_unavailable',
      error:
        error instanceof Error
          ? error.message
          : 'Failed to read from localStorage.',
    }
  }

  if (rawValue === null) {
    return { status: 'empty' }
  }

  let parsed: unknown
  try {
    parsed = JSON.parse(rawValue) as unknown
  } catch (error) {
    return {
      status: 'invalid_json',
      error:
        error instanceof Error ? error.message : 'Saved configuration is not valid JSON.',
    }
  }

  if (!isBusinessConfiguration(parsed)) {
    return {
      status: 'invalid_structure',
      error: 'Saved configuration does not match the expected MEMORA schema.',
    }
  }

  return { status: 'valid', config: parsed }
}

/**
 * Reads MEMORA's saved configuration from localStorage.
 * Returns null if storage is unavailable, empty, or contains invalid data.
 */
export function loadBusinessConfig(): BusinessConfiguration | null {
  const result = loadBusinessConfigWithStatus()
  return result.status === 'valid' ? result.config : null
}

/**
 * Saves the complete BusinessConfiguration to localStorage after refreshing
 * metadata.updatedAt. Returns true on success, false if storage fails.
 */
export function saveBusinessConfig(config: BusinessConfiguration): boolean {
  const storageLookup = getSafeLocalStorage()
  if (!storageLookup.available) {
    return false
  }

  const configToSave: BusinessConfiguration = {
    ...config,
    metadata: {
      ...config.metadata,
      updatedAt: new Date().toISOString(),
    },
  }

  try {
    storageLookup.storage.setItem(
      BUSINESS_CONFIG_STORAGE_KEY,
      JSON.stringify(configToSave),
    )
    return true
  } catch {
    return false
  }
}

/**
 * Removes only MEMORA's business configuration key from localStorage.
 * Never clears unrelated localStorage keys.
 */
export function clearBusinessConfig(): boolean {
  const storageLookup = getSafeLocalStorage()
  if (!storageLookup.available) {
    return false
  }

  try {
    storageLookup.storage.removeItem(BUSINESS_CONFIG_STORAGE_KEY)
    return true
  } catch {
    return false
  }
}
