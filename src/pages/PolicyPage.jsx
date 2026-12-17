import { Link } from 'react-router-dom'
import { FileWarning } from 'lucide-react'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

const POLICY_CONTENT = {
  privacy: {
    title: 'Privacy Policy (Draft)',
    summary:
      'Draft placeholder for the Univoc Pharma Privacy Policy, pending formal legal review and company approval prior to live storefront launch.',
    points: [
      'This frontend prototype does not transmit personal data, newsletter sign-ups, or login credentials to any backend server.',
      'Shopping bag, wishlist, and sample demonstration order records are stored strictly inside your local browser via LocalStorage.',
      'Official data collection, retention, and privacy disclosures will be published here upon company approval.',
    ],
  },
  terms: {
    title: 'Terms and Conditions (Draft)',
    summary:
      'Draft placeholder for Univoc Pharma Storefront Terms and Conditions, pending formal legal review and company approval.',
    points: [
      'All product prices shown in this prototype are indicative demonstration prices and are subject to final company confirmation.',
      'Product usage instructions, precautions, and commercial terms will be finalized in official company documentation.',
      'Business Plan documentation presented on this website is informational and subject to company policies and applicable compliance requirements.',
    ],
  },
  'shipping-returns': {
    title: 'Shipping and Returns Policy (Draft)',
    summary:
      'Draft placeholder for Univoc Pharma Shipping, Delivery, and Returns Policy, pending company operational approval.',
    points: [
      'Delivery timelines, shipping fee thresholds, and return eligibility windows are awaiting official company policy confirmation.',
      'No real shipments are dispatched through this frontend prototype.',
    ],
  },
}

export default function PolicyPage({ type = 'privacy' }) {
  const data = POLICY_CONTENT[type] || POLICY_CONTENT.privacy
  useDocumentTitle(`${data.title} | Univoc Pharma`)

  return (
    <main className="min-h-[75vh] bg-[#FAF7F2] py-14 px-5">
      <div className="mx-auto max-w-3xl rounded-2xl border border-[#E2E8F0] bg-white p-8 sm:p-10">
        <div className="inline-flex items-center gap-2 rounded-full border border-[#C5A047]/60 bg-[#FDF9EE] px-3.5 py-1 text-xs font-semibold text-[#9A7A2E]">
          <FileWarning className="h-3.5 w-3.5" />
          <span>Draft Policy — Pending Company Approval</span>
        </div>

        <h1 className="section-heading mt-4">{data.title}</h1>
        <p className="mt-3 text-sm leading-relaxed text-[#64748B]">{data.summary}</p>

        <ul className="mt-6 space-y-3 border-t border-[#E2E8F0] pt-6 text-sm text-[#172B42]">
          {data.points.map((pt) => (
            <li key={pt} className="flex items-start gap-2.5">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#103B78]" />
              <span>{pt}</span>
            </li>
          ))}
        </ul>

        <div className="mt-8">
          <Link
            to="/"
            className="inline-block rounded-full bg-[#0D1F3C] px-6 py-2.5 text-sm font-medium text-white hover:bg-[#103B78]"
          >
            Return Home
          </Link>
        </div>
      </div>
    </main>
  )
}
