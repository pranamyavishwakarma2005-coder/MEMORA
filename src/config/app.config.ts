import type { NavItem } from '../types/platform.types'

export const APP_CONFIG = {
  name: 'MEMORA',
  tagline: 'Adaptable Business Memory & Management Platform',
  description:
    'Built for small-scale businesses across India with shared core workflows and configurable business-specific fields.',
  checkpointLabel: 'Checkpoint 0 · Foundation',
} as const

export const PRIMARY_NAV_ITEMS: readonly NavItem[] = [
  { label: 'Overview', to: '/' },
  { label: 'Workspace Shell', to: '/workspace' },
] as const
