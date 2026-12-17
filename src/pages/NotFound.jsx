import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

export default function NotFound() {
  useDocumentTitle('Page Not Found | Univoc Pharma')

  return (
    <main className="flex min-h-[75vh] items-center justify-center bg-[#FAF7F2] px-5 py-20 text-center">
      <div className="max-w-md space-y-4">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C5A047]">404</p>
        <h1 className="section-heading">Page Not Found</h1>
        <p className="text-sm text-[#64748B]">
          The Univoc Pharma page you requested could not be found. Explore our product collection or return to the homepage.
        </p>
        <div className="pt-3 flex justify-center gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-full bg-[#0D1F3C] px-6 py-3 text-sm font-medium text-white hover:bg-[#103B78]"
          >
            <span>Return Home</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            to="/shop"
            className="inline-flex items-center rounded-full border border-[#E2E8F0] bg-white px-6 py-3 text-sm font-medium text-[#0D1F3C] hover:bg-[#DCEEFF]/40"
          >
            Shop All
          </Link>
        </div>
      </div>
    </main>
  )
}
