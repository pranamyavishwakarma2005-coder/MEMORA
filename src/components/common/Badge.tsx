import type { ReactNode } from 'react'

type BadgeVariant = 'neutral' | 'purple' | 'emerald'

interface BadgeProps {
  children: ReactNode
  variant?: BadgeVariant
}

const VARIANT_CLASSES: Record<BadgeVariant, string> = {
  neutral: 'bg-slate-100 text-slate-700 ring-slate-200',
  purple: 'bg-purple-50 text-purple-700 ring-purple-200',
  emerald: 'bg-emerald-50 text-emerald-700 ring-emerald-200',
}

/** Small pill label for status indicators and metadata tags. */
export function Badge({ children, variant = 'neutral' }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset ${VARIANT_CLASSES[variant]}`}
    >
      {children}
    </span>
  )
}
