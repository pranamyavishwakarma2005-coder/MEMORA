import { useContext } from 'react'
import {
  BusinessConfigContext,
  type BusinessConfigContextValue,
} from '../context/businessConfig.context'

/**
 * Accesses MEMORA's active business configuration state and update actions.
 * Throws a clear error if used outside BusinessConfigProvider.
 */
export function useBusinessConfig(): BusinessConfigContextValue {
  const context = useContext(BusinessConfigContext)

  if (!context) {
    throw new Error(
      'useBusinessConfig must be used within a BusinessConfigProvider.',
    )
  }

  return context
}
