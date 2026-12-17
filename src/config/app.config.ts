import {
  Bell,
  Brain,
  ClipboardList,
  Compass,
  Home,
  LayoutDashboard,
  Settings,
  Users,
} from 'lucide-react'
import type { NavItem } from '../types/platform.types'

export const APP_CONFIG = {
  name: 'MEMORA',
  tagline: 'Adaptable Business Memory & Management Platform',
  description:
    'Built for small-scale businesses across India with shared core workflows and configurable business-specific fields.',
  checkpointLabel: 'Checkpoint 2 · Business Config',
  workspacePlaceholder: {
    name: 'Your Business Workspace',
    status: 'Category not configured yet',
  },
} as const

export const APP_NAV_ITEMS: readonly NavItem[] = [
  {
    label: 'Dashboard',
    to: '/dashboard',
    description: 'High-level workspace summary and daily activity overview',
    icon: LayoutDashboard,
    section: 'workspace',
  },
  {
    label: 'Customers',
    to: '/customers',
    description: 'Shared customer directory and relationship memory',
    icon: Users,
    section: 'workspace',
  },
  {
    label: 'Business Records',
    to: '/records',
    description: 'Orders, jobs, bookings, or service logs adapted to your trade',
    icon: ClipboardList,
    section: 'workspace',
  },
  {
    label: 'Reminders',
    to: '/reminders',
    description: 'Follow-ups, due dates, and recurring customer touchpoints',
    icon: Bell,
    section: 'workspace',
  },
  {
    label: 'Memory Assistant',
    to: '/assistant',
    description: 'Future natural-language search across business memory',
    icon: Brain,
    section: 'workspace',
  },
  {
    label: 'Overview',
    to: '/',
    description: 'Platform introduction and architectural overview',
    icon: Home,
    section: 'platform',
  },
  {
    label: 'Business Workspace',
    to: '/workspace',
    description: 'Business setup, profile details, and active workspace summary',
    icon: Compass,
    section: 'platform',
  },
  {
    label: 'Settings',
    to: '/settings',
    description: 'Business profile, category selection, and field configuration',
    icon: Settings,
    section: 'platform',
  },
] as const
