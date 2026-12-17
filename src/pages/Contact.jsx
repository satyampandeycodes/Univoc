import { useState } from 'react'
import { CheckCircle2, MessageSquare } from 'lucide-react'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

export default function Contact() {
  useDocumentTitle(
    'Contact Us | Univoc Pharma',
    'Frontend inquiry form demonstration for Univoc Pharma.'
  )

  const [form, setForm] = useState({ name: '', email: '', topic: 'Product Inquiry', message: '' })
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.name.trim() || !form.email.includes('@') || !form.message.trim()) {
      setError('Please complete your name, a valid email address, and your message.')
      return
    }
    setError('')
    setSubmitted(true)
  }

  return (
    <main className="min-h-screen bg-[#FAF7F2] py-12 sm:py-16">
      <div className="mx-auto max-w-[920px] px-5 sm:px-8">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C5A047]">
          Customer Assistance
        </p>
        <h1 className="section-heading mt-2">Contact Univoc Pharma</h1>
        <p className="mt-2 max-w-xl text-sm text-[#64748B]">
          Preview the customer inquiry interface. Official company phone numbers, email addresses, and office locations will be populated upon launch approval.
        </p>

        <div className="mt-8 rounded-2xl border border-[#E2E8F0] bg-white p-6 sm:p-8">
          {submitted ? (
            <div className="py-8 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#DCEEFF] text-[#103B78]">
                <CheckCircle2 className="h-6 w-6" />
              </div>
              <h2 className="mt-4 font-serif-display text-3xl font-medium text-[#0D1F3C]">
                Demo Inquiry Received
              </h2>
              <p className="mt-2 text-sm text-[#64748B]">
                This prototype form validates locally and does not send emails to a server.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false)
                  setForm({ name: '', email: '', topic: 'Product Inquiry', message: '' })
                }}
                className="mt-6 rounded-full bg-[#0D1F3C] px-6 py-2.5 text-sm font-medium text-white"
              >
                Send Another Demo Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#103B78]">
                <MessageSquare className="h-4 w-4" />
                <span>Prototype Inquiry Form</span>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="text-xs font-semibold text-[#0D1F3C]">
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-[#E2E8F0] bg-[#FAF7F2]/50 px-3.5 py-2.5 text-sm focus:border-[#103B78] focus:bg-white focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="text-xs font-semibold text-[#0D1F3C]">
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-[#E2E8F0] bg-[#FAF7F2]/50 px-3.5 py-2.5 text-sm focus:border-[#103B78] focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-topic" className="text-xs font-semibold text-[#0D1F3C]">
                  Subject
                </label>
                <select
                  id="contact-topic"
                  value={form.topic}
                  onChange={(e) => setForm({ ...form, topic: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-[#E2E8F0] bg-[#FAF7F2]/50 px-3.5 py-2.5 text-sm focus:border-[#103B78] focus:bg-white focus:outline-none"
                >
                  <option>Product Inquiry</option>
                  <option>Skincare &amp; Personal Care Information</option>
                  <option>Business Plan Documentation</option>
                  <option>Prototype Feedback</option>
                </select>
              </div>

              <div>
                <label htmlFor="contact-message" className="text-xs font-semibold text-[#0D1F3C]">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-[#E2E8F0] bg-[#FAF7F2]/50 px-3.5 py-2.5 text-sm focus:border-[#103B78] focus:bg-white focus:outline-none"
                />
              </div>

              {error && <p className="text-xs text-red-600">{error}</p>}

              <button
                type="submit"
                className="rounded-full bg-[#0D1F3C] px-7 py-3 text-sm font-medium text-white transition hover:bg-[#103B78]"
              >
                Submit Demo Inquiry
              </button>
            </form>
          )}
        </div>
      </div>
    </main>
  )
}
