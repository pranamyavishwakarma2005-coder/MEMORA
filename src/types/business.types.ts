/**
 * Domain types for MEMORA's adaptable Business Configuration System.
 * These contracts decouple shared workflows from any single industry
 * so Indian small businesses can customize terminology, customer attributes,
 * and operational record schemas via configuration.
 */

export type BusinessCategoryId =
  | 'kirana'
  | 'tailoring'
  | 'salon'
  | 'mobile_repair'
  | 'bakery'
  | 'garage'
  | 'jewellery'
  | 'printing'
  | 'custom'

export type FieldDataType =
  | 'text'
  | 'textarea'
  | 'number'
  | 'currency'
  | 'date'
  | 'phone'
  | 'select'
  | 'boolean'

export type StatusBadgeTone = 'neutral' | 'purple' | 'emerald' | 'amber'

export interface ConfigurableField {
  id: string
  key: string
  label: string
  type: FieldDataType
  required: boolean
  options?: readonly string[]
  placeholder?: string
  helperText?: string
  unit?: string
  isSystemDefault?: boolean
}

export interface BusinessProfile {
  id: string
  businessName: string
  ownerName?: string
  phone?: string
  city?: string
  state?: string
  categoryId: BusinessCategoryId
}

export interface BusinessTerminology {
  customerSingular: string
  customerPlural: string
  recordSingular: string
  recordPlural: string
}

export interface RecordStatusDefinition {
  id: string
  key: string
  label: string
  tone: StatusBadgeTone
  isTerminal?: boolean
}

export interface RecordTypeDefinition {
  id: string
  key: string
  singularLabel: string
  pluralLabel: string
  description: string
  statuses: readonly RecordStatusDefinition[]
  fields: readonly ConfigurableField[]
}

export interface BusinessCategoryTemplate {
  id: BusinessCategoryId
  name: string
  tagline: string
  description: string
  defaultTerminology: BusinessTerminology
  defaultCustomerFields: readonly ConfigurableField[]
  defaultRecordTypes: readonly RecordTypeDefinition[]
  suggestedReminderTopics?: readonly string[]
}

export interface BusinessConfigurationMetadata {
  isConfigured: boolean
  schemaVersion: number
  createdAt: string
  updatedAt: string
}

export interface BusinessConfiguration {
  profile: BusinessProfile
  terminology: BusinessTerminology
  customerFields: readonly ConfigurableField[]
  recordTypes: readonly RecordTypeDefinition[]
  metadata: BusinessConfigurationMetadata
}
