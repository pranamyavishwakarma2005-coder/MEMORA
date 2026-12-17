import {
  useCallback,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react'
import {
  clearBusinessConfig,
  loadBusinessConfigWithStatus,
  saveBusinessConfig,
} from '../services/businessConfig.service'
import type {
  BusinessCategoryId,
  BusinessConfiguration,
  BusinessProfile,
  BusinessTerminology,
  ConfigurableField,
  RecordStatusDefinition,
  RecordTypeDefinition,
} from '../types/business.types'
import {
  createConfigFromCategory,
  generateConfigId,
} from '../utils/businessConfig.utils'
import {
  BusinessConfigContext,
  type BusinessConfigContextValue,
  type NewConfigurableFieldInput,
  type NewRecordTypeInput,
} from './businessConfig.context'

export type {
  BusinessConfigContextValue,
  NewConfigurableFieldInput,
  NewRecordTypeInput,
}

function cloneConfigurableField(field: ConfigurableField): ConfigurableField {
  return {
    ...field,
    options: field.options ? [...field.options] : undefined,
  }
}

function cloneRecordStatus(
  status: RecordStatusDefinition,
): RecordStatusDefinition {
  return { ...status }
}

function cloneRecordType(
  recordType: RecordTypeDefinition,
): RecordTypeDefinition {
  return {
    ...recordType,
    statuses: recordType.statuses.map(cloneRecordStatus),
    fields: recordType.fields.map(cloneConfigurableField),
  }
}

interface BusinessConfigProviderProps {
  children: ReactNode
}

/**
 * Provides active MEMORA workspace configuration state, typed update actions,
 * and safe localStorage persistence to the component tree.
 */
export function BusinessConfigProvider({
  children,
}: BusinessConfigProviderProps) {
  const [initialLoad] = useState(() => loadBusinessConfigWithStatus())
  const [config, setConfig] = useState<BusinessConfiguration | null>(() =>
    initialLoad.status === 'valid' ? initialLoad.config : null,
  )
  const [isLoading] = useState<boolean>(false)
  const [storageWarning, setStorageWarning] = useState<string | null>(() =>
    initialLoad.status === 'valid' || initialLoad.status === 'empty'
      ? null
      : initialLoad.error,
  )

  const configRef = useRef<BusinessConfiguration | null>(config)

  const commitNextConfig = useCallback(
    (nextConfig: BusinessConfiguration): BusinessConfiguration => {
      const timestampedConfig: BusinessConfiguration = {
        ...nextConfig,
        metadata: {
          ...nextConfig.metadata,
          updatedAt: new Date().toISOString(),
        },
      }

      configRef.current = timestampedConfig
      setConfig(timestampedConfig)

      const saved = saveBusinessConfig(timestampedConfig)
      if (!saved) {
        setStorageWarning(
          'Changes are active for this session, but could not be saved to browser storage.',
        )
      } else {
        setStorageWarning(null)
      }

      return timestampedConfig
    },
    [],
  )

  const updateExistingConfig = useCallback(
    (updater: (current: BusinessConfiguration) => BusinessConfiguration) => {
      const current = configRef.current
      if (!current) return
      const nextConfig = updater(current)
      commitNextConfig(nextConfig)
    },
    [commitNextConfig],
  )

  const applyCategoryTemplate = useCallback(
    (
      categoryId: BusinessCategoryId,
      businessName?: string,
    ): BusinessConfiguration => {
      const freshConfig = createConfigFromCategory(categoryId, businessName)
      return commitNextConfig(freshConfig)
    },
    [commitNextConfig],
  )

  const updateProfile = useCallback(
    (updates: Partial<Omit<BusinessProfile, 'id'>>) => {
      updateExistingConfig((current) => {
        const nextProfile: BusinessProfile = {
          ...current.profile,
          ...updates,
          id: current.profile.id,
        }

        return {
          ...current,
          profile: nextProfile,
          metadata: {
            ...current.metadata,
            isConfigured: nextProfile.businessName.trim().length > 0,
          },
        }
      })
    },
    [updateExistingConfig],
  )

  const updateTerminology = useCallback(
    (updates: Partial<BusinessTerminology>) => {
      updateExistingConfig((current) => ({
        ...current,
        terminology: {
          ...current.terminology,
          ...updates,
        },
      }))
    },
    [updateExistingConfig],
  )

  const addCustomerField = useCallback(
    (field: NewConfigurableFieldInput) => {
      updateExistingConfig((current) => {
        const nextField = cloneConfigurableField({
          ...field,
          id: field.id ?? generateConfigId('field'),
        })

        return {
          ...current,
          customerFields: [...current.customerFields, nextField],
        }
      })
    },
    [updateExistingConfig],
  )

  const updateCustomerField = useCallback(
    (fieldId: string, updates: Partial<Omit<ConfigurableField, 'id'>>) => {
      updateExistingConfig((current) => ({
        ...current,
        customerFields: current.customerFields.map((field) => {
          if (field.id !== fieldId) return field
          return cloneConfigurableField({
            ...field,
            ...updates,
            id: field.id,
            options:
              updates.options !== undefined ? updates.options : field.options,
          })
        }),
      }))
    },
    [updateExistingConfig],
  )

  const removeCustomerField = useCallback(
    (fieldId: string) => {
      updateExistingConfig((current) => ({
        ...current,
        customerFields: current.customerFields.filter(
          (field) => field.id !== fieldId,
        ),
      }))
    },
    [updateExistingConfig],
  )

  const addRecordType = useCallback(
    (recordType: NewRecordTypeInput) => {
      updateExistingConfig((current) => {
        const nextRecordType = cloneRecordType({
          ...recordType,
          id: recordType.id ?? generateConfigId('rt'),
        })

        return {
          ...current,
          recordTypes: [...current.recordTypes, nextRecordType],
        }
      })
    },
    [updateExistingConfig],
  )

  const updateRecordType = useCallback(
    (
      recordTypeId: string,
      updates: Partial<Omit<RecordTypeDefinition, 'id'>>,
    ) => {
      updateExistingConfig((current) => ({
        ...current,
        recordTypes: current.recordTypes.map((recordType) => {
          if (recordType.id !== recordTypeId) return recordType
          return cloneRecordType({
            ...recordType,
            ...updates,
            id: recordType.id,
            statuses:
              updates.statuses !== undefined
                ? updates.statuses
                : recordType.statuses,
            fields:
              updates.fields !== undefined
                ? updates.fields
                : recordType.fields,
          })
        }),
      }))
    },
    [updateExistingConfig],
  )

  const removeRecordType = useCallback(
    (recordTypeId: string) => {
      updateExistingConfig((current) => ({
        ...current,
        recordTypes: current.recordTypes.filter(
          (recordType) => recordType.id !== recordTypeId,
        ),
      }))
    },
    [updateExistingConfig],
  )

  const resetConfig = useCallback(() => {
    configRef.current = null
    setConfig(null)
    const cleared = clearBusinessConfig()
    setStorageWarning(
      cleared
        ? null
        : 'Workspace reset in memory, but browser storage could not be cleared.',
    )
  }, [])

  const value = useMemo<BusinessConfigContextValue>(
    () => ({
      config,
      isLoading,
      storageWarning,
      applyCategoryTemplate,
      updateProfile,
      updateTerminology,
      addCustomerField,
      updateCustomerField,
      removeCustomerField,
      addRecordType,
      updateRecordType,
      removeRecordType,
      resetConfig,
    }),
    [
      config,
      isLoading,
      storageWarning,
      applyCategoryTemplate,
      updateProfile,
      updateTerminology,
      addCustomerField,
      updateCustomerField,
      removeCustomerField,
      addRecordType,
      updateRecordType,
      removeRecordType,
      resetConfig,
    ],
  )

  return (
    <BusinessConfigContext.Provider value={value}>
      {children}
    </BusinessConfigContext.Provider>
  )
}
