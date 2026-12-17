import type { ReactNode } from 'react'

interface CardProps {
  title?: string
  subtitle?: string
  icon?: ReactNode
  children: ReactNode
  className?: string
}

/** Reusable surface container with consistent border, padding, and heading hierarchy. */
export function Card({
  title,
  subtitle,
  icon,
  children,
  className = '',
}: CardProps) {
  return (
    <section
      className={`rounded-xl border border-slate-200 bg-white p-6 shadow-xs ${className}`}
    >
      {(title || subtitle || icon) && (
        <header className="mb-4 flex items-start gap-3">
          {icon && (
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-purple-50 text-purple-700">
              {icon}
            </div>
          )}
          <div>
            {title && (
              <h2 className="text-base font-semibold text-slate-900">
                {title}
              </h2>
            )}
            {subtitle && (
              <p className="mt-0.5 text-sm text-slate-600">{subtitle}</p>
            )}
          </div>
        </header>
      )}
      {children}
    </section>
  )
}
