import {
  CakeSlice,
  Check,
  Gem,
  Printer,
  Scissors,
  SlidersHorizontal,
  Smartphone,
  Sparkles,
  Store,
  Wrench,
  type LucideIcon,
} from 'lucide-react'
import { BUSINESS_CATEGORY_LIST } from '../../config/businessCategories.config'
import type { BusinessCategoryId } from '../../types/business.types'

interface CategorySelectorGridProps {
  selectedCategoryId: BusinessCategoryId | null
  onSelect: (categoryId: BusinessCategoryId) => void
}

const CATEGORY_ICONS: Record<BusinessCategoryId, LucideIcon> = {
  kirana: Store,
  tailoring: Scissors,
  salon: Sparkles,
  mobile_repair: Smartphone,
  bakery: CakeSlice,
  garage: Wrench,
  jewellery: Gem,
  printing: Printer,
  custom: SlidersHorizontal,
}

/**
 * Responsive, accessible grid displaying all business category templates
 * from BUSINESS_CATEGORY_LIST for workspace selection.
 */
export function CategorySelectorGrid({
  selectedCategoryId,
  onSelect,
}: CategorySelectorGridProps) {
  return (
    <div
      className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3"
      role="group"
      aria-label="Business categories"
    >
      {BUSINESS_CATEGORY_LIST.map((category) => {
        const Icon = CATEGORY_ICONS[category.id]
        const isSelected = selectedCategoryId === category.id

        return (
          <button
            key={category.id}
            type="button"
            aria-pressed={isSelected}
            onClick={() => onSelect(category.id)}
            className={[
              'group flex flex-col items-start rounded-xl border p-4 text-left transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-600',
              isSelected
                ? 'border-purple-600 bg-purple-50/70 ring-1 ring-purple-600 shadow-xs'
                : 'border-slate-200 bg-white hover:border-purple-300 hover:bg-slate-50/80',
            ].join(' ')}
          >
            <div className="flex w-full items-start justify-between gap-3">
              <span
                className={[
                  'flex h-10 w-10 shrink-0 items-center justify-center rounded-lg transition-colors',
                  isSelected
                    ? 'bg-purple-600 text-white'
                    : 'bg-purple-50 text-purple-700 group-hover:bg-purple-100',
                ].join(' ')}
              >
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>

              {isSelected && (
                <span className="inline-flex items-center gap-1 rounded-full bg-purple-600 px-2 py-0.5 text-[11px] font-semibold text-white">
                  <Check className="h-3 w-3" aria-hidden="true" />
                  Selected
                </span>
              )}
            </div>

            <p className="mt-3 text-sm font-semibold text-slate-900">
              {category.name}
            </p>
            <p className="mt-1 text-xs leading-relaxed text-slate-600">
              {category.tagline}
            </p>
          </button>
        )
      })}
    </div>
  )
}
