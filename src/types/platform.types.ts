import type { LucideIcon } from 'lucide-react'

/**
 * Core, industry-agnostic platform types for MEMORA.
 * Shared workflows rely on these primitives while individual business
 * categories supply their own configurable field definitions later.
 */

export type NavSection = 'workspace' | 'platform'

export interface NavItem {
  label: string
  to: string
  description: string
  icon: LucideIcon
  section: NavSection
}

export type FieldDataType =
  | 'text'
  | 'number'
  | 'currency'
  | 'date'
  | 'phone'
  | 'select'
  | 'boolean'

export interface ConfigurableField {
  key: string
  label: string
  type: FieldDataType
  required: boolean
  options?: readonly string[]
  placeholder?: string
}

export interface BusinessWorkspaceConfig {
  id: string
  displayName: string
  categoryKey: string
  customFields: readonly ConfigurableField[]
}
