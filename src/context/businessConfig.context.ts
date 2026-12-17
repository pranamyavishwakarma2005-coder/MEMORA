import { createContext } from 'react'
import type {
  BusinessCategoryId,
  BusinessConfiguration,
  BusinessProfile,
  BusinessTerminology,
  ConfigurableField,
  RecordTypeDefinition,
} from '../types/business.types'

export type NewConfigurableFieldInput = Omit<ConfigurableField, 'id'> & {
  id?: string
}

export type NewRecordTypeInput = Omit<RecordTypeDefinition, 'id'> & {
  id?: string
}

export interface BusinessConfigContextValue {
  config: BusinessConfiguration | null
  isLoading: boolean
  storageWarning: string | null
  applyCategoryTemplate: (
    categoryId: BusinessCategoryId,
    businessName?: string,
  ) => BusinessConfiguration
  updateProfile: (updates: Partial<Omit<BusinessProfile, 'id'>>) => void
  updateTerminology: (updates: Partial<BusinessTerminology>) => void
  addCustomerField: (field: NewConfigurableFieldInput) => void
  updateCustomerField: (
    fieldId: string,
    updates: Partial<Omit<ConfigurableField, 'id'>>,
  ) => void
  removeCustomerField: (fieldId: string) => void
  addRecordType: (recordType: NewRecordTypeInput) => void
  updateRecordType: (
    recordTypeId: string,
    updates: Partial<Omit<RecordTypeDefinition, 'id'>>,
  ) => void
  removeRecordType: (recordTypeId: string) => void
  resetConfig: () => void
}

export const BusinessConfigContext = createContext<
  BusinessConfigContextValue | undefined
>(undefined)
