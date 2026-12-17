import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Card } from '../components/common/Card'

/** Fallback page for unmatched routes. */
export function NotFoundPage() {
  return (
    <div className="mx-auto max-w-lg py-12">
      <Card
        title="Page not found"
        subtitle="The route you requested does not exist in MEMORA yet."
      >
        <Link
          to="/"
          className="inline-flex items-center gap-2 rounded-lg bg-purple-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-purple-700"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Return to Overview
        </Link>
      </Card>
    </div>
  )
}
