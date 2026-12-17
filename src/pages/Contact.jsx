import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  Send,
  Sparkles,
  User,
} from 'lucide-react'
import contactBg from '../assets/contact/contact-bg.jpg'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

const TOPICS = [
  'Product Inquiry',
  'Skincare & Personal Care Information',
  'Business Plan Documentation',
  'Prototype Feedback',
]

const CONTACT_CHANNELS = [
  {
    icon: Mail,
    label: 'Email Support',
    value: 'Official address pending launch approval',
  },
  {
    icon: Phone,
    label: 'Customer Helpline',
    value: 'Official number pending company confirmation',
  },
  {
    icon: MapPin,
    label: 'Corporate Office',
    value: 'Office details will be published upon launch',
  },
  {
    icon: Clock,
    label: 'Prototype Mode',
    value: 'Local validation preview (no server dispatch)',
  },
]

export default function Contact() {
  useDocumentTitle(
    'Contact Us | Univoc Pharma',
    'Frontend inquiry form demonstration for Univoc Pharma.'
  )

  const [form, setForm] = useState({ name: '', email: '', topic: TOPICS[0], message: '' })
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
    <main className="min-h-screen bg-[#FAF7F2] pb-20">
      {/* Dedicated Architectural-Botanical Background Banner (Distinct from About Us) */}
      <section className="relative overflow-hidden border-b-2 border-[#C5A047]/70 bg-[#0D1F3C] pt-11 pb-26 sm:pt-16 sm:pb-40 text-white">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <img
            src={contactBg}
            alt=""
            loading="eager"
            className="h-full w-full object-cover object-center sm:object-right"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0D1F3C]/90 via-[#0D1F3C]/72 to-[#0D1F3C]/40" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0D1F3C]/35 via-transparent to-[#0D1F3C]/75" />
        </div>

        <div className="relative z-10 mx-auto max-w-[1160px] px-5 sm:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C5A047]">
              Customer Assistance
            </p>
            <h1 className="mt-2.5 font-serif-display text-[2rem] min-[360px]:text-4xl font-normal tracking-tight text-white sm:text-5xl lg:text-[3.5rem] lg:leading-[1.05]">
              Contact Univoc Pharma
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-[#DCEEFF]/90 sm:text-base">
              Preview the customer inquiry interface. Official company phone numbers, email addresses, and office locations will be populated upon launch approval.
            </p>
          </div>
        </div>
      </section>

      {/* Equal-Height Balanced Contact Cards overlapping the atmospheric header */}
      <section className="relative z-10 mx-auto -mt-16 max-w-[1160px] px-4 sm:-mt-28 sm:px-8">
        <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Left Card: Contact Information & Quick Links */}
          <div className="lg:col-span-5 flex">
            <div className="flex h-full w-full flex-col overflow-hidden rounded-3xl border border-[#E2E8F0] bg-white shadow-[0_22px_54px_rgba(13,31,60,0.09)]">
              <div
                className="h-1 w-full bg-gradient-to-r from-[#0D1F3C] via-[#103B78] to-[#C5A047]"
                aria-hidden="true"
              />

              <div className="flex flex-1 flex-col justify-between p-5 sm:p-8">
                <div>
                  <div className="border-b border-[#E2E8F0] pb-5">
                    <div className="inline-flex items-center gap-2 rounded-full border border-[#B8D8F3]/70 bg-[#F4F9FF] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#103B78]">
                      <Sparkles className="h-3.5 w-3.5 text-[#C5A047]" />
                      <span>Support &amp; Channels</span>
                    </div>
                    <h2 className="mt-3 font-serif-display text-3xl font-medium text-[#0D1F3C]">
                      Get in Touch
                    </h2>
                    <p className="mt-1 text-xs sm:text-sm text-[#64748B]">
                      Official support details and prototype preview channels.
                    </p>
                  </div>

                  <ul className="mt-5 space-y-3">
                    {CONTACT_CHANNELS.map((item) => {
                      const Icon = item.icon
                      return (
                        <li
                          key={item.label}
                          className="flex items-start gap-3.5 rounded-xl border border-[#E2E8F0]/80 bg-[#FAF7F2]/65 p-3.5"
                        >
                          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#B8D8F3]/70 bg-white text-[#103B78]">
                            <Icon className="h-4 w-4" />
                          </span>
                          <div className="min-w-0">
                            <p className="text-xs font-semibold text-[#0D1F3C]">{item.label}</p>
                            <p className="mt-0.5 text-xs leading-relaxed text-[#64748B]">
                              {item.value}
                            </p>
                          </div>
                        </li>
                      )
                    })}
                  </ul>
                </div>

                <div className="mt-6 border-t border-[#E2E8F0] pt-5">
                  <div className="rounded-xl border border-[#B8D8F3]/80 bg-[#F4F9FF] p-4 space-y-2.5">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#103B78]">
                      Explore Further
                    </p>
                    <div className="flex flex-wrap gap-x-5 gap-y-2">
                      <Link
                        to="/shop"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0D1F3C] hover:text-[#103B78] hover:underline"
                      >
                        <span>Browse Catalogue</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                      <Link
                        to="/business-plan"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0D1F3C] hover:text-[#103B78] hover:underline"
                      >
                        <span>Business Plan</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                      <Link
                        to="/about"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0D1F3C] hover:text-[#103B78] hover:underline"
                      >
                        <span>About Us</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Card: Polished Inquiry Form */}
          <div className="lg:col-span-7 flex">
            <div className="flex h-full w-full flex-col overflow-hidden rounded-3xl border border-[#E2E8F0] bg-white shadow-[0_22px_54px_rgba(13,31,60,0.09)]">
              <div
                className="h-1 w-full bg-gradient-to-r from-[#0D1F3C] via-[#103B78] to-[#C5A047]"
                aria-hidden="true"
              />

              <div className="flex flex-1 flex-col justify-between p-5 sm:p-8">
                {submitted ? (
                  <div className="flex flex-1 flex-col items-center justify-center py-12 text-center">
                    <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#DCEEFF] text-[#103B78]">
                      <CheckCircle2 className="h-7 w-7" />
                    </div>
                    <h2 className="mt-5 font-serif-display text-3xl sm:text-4xl font-medium text-[#0D1F3C]">
                      Demo Inquiry Received
                    </h2>
                    <p className="mt-2.5 max-w-md text-sm leading-relaxed text-[#64748B]">
                      This prototype form validates locally and does not send emails to a server.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false)
                        setForm({ name: '', email: '', topic: TOPICS[0], message: '' })
                      }}
                      className="mt-7 rounded-full bg-[#0D1F3C] px-7 py-3 text-sm font-medium text-white shadow-sm transition hover:bg-[#103B78]"
                    >
                      Send Another Demo Message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="flex flex-1 flex-col justify-between space-y-5">
                    <div className="space-y-5">
                      {/* Form Header matching Left Card Header */}
                      <div className="border-b border-[#E2E8F0] pb-5">
                        <div className="inline-flex items-center gap-2 rounded-full border border-[#B8D8F3]/70 bg-[#F4F9FF] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#103B78]">
                          <MessageSquare className="h-3.5 w-3.5" />
                          <span>Prototype Inquiry Form</span>
                        </div>
                        <h2 className="mt-3 font-serif-display text-3xl font-medium text-[#0D1F3C]">
                          Send Us a Message
                        </h2>
                        <p className="mt-1 text-xs sm:text-sm text-[#64748B]">
                          Select a topic and share your inquiry below to preview the submission flow.
                        </p>
                      </div>

                      {/* Topic Pills */}
                      <div>
                        <span className="block text-xs font-semibold uppercase tracking-wider text-[#0D1F3C]">
                          Subject Topic
                        </span>
                        <div
                          className="mt-2.5 flex flex-wrap gap-2"
                          role="radiogroup"
                          aria-label="Subject topic"
                        >
                          {TOPICS.map((topic) => {
                            const active = form.topic === topic
                            return (
                              <button
                                key={topic}
                                type="button"
                                role="radio"
                                aria-checked={active}
                                onClick={() => setForm({ ...form, topic })}
                                className={`rounded-full border px-3 py-1.5 text-[11px] sm:px-3.5 sm:text-xs font-medium transition ${
                                  active
                                    ? 'border-[#0D1F3C] bg-[#0D1F3C] text-white shadow-xs'
                                    : 'border-[#E2E8F0] bg-[#FAF7F2]/70 text-[#172B42] hover:border-[#103B78]/50 hover:bg-white'
                                }`}
                              >
                                {topic}
                              </button>
                            )
                          })}
                        </div>
                      </div>

                      {/* Name & Email */}
                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div>
                          <label
                            htmlFor="contact-name"
                            className="block text-xs font-semibold text-[#0D1F3C]"
                          >
                            Your Name
                          </label>
                          <div className="relative mt-1.5">
                            <User className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B]" />
                            <input
                              id="contact-name"
                              type="text"
                              value={form.name}
                              onChange={(e) => setForm({ ...form, name: e.target.value })}
                              placeholder="Aarav Mehta"
                              className="w-full rounded-xl border border-[#E2E8F0] bg-[#FAF7F2]/60 py-2.5 pl-10 pr-3.5 text-sm text-[#172B42] placeholder:text-[#64748B]/65 transition focus:border-[#103B78] focus:bg-white focus:ring-4 focus:ring-[#DCEEFF]/60 focus:outline-none"
                            />
                          </div>
                        </div>

                        <div>
                          <label
                            htmlFor="contact-email"
                            className="block text-xs font-semibold text-[#0D1F3C]"
                          >
                            Email Address
                          </label>
                          <div className="relative mt-1.5">
                            <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B]" />
                            <input
                              id="contact-email"
                              type="email"
                              value={form.email}
                              onChange={(e) => setForm({ ...form, email: e.target.value })}
                              placeholder="name@example.com"
                              className="w-full rounded-xl border border-[#E2E8F0] bg-[#FAF7F2]/60 py-2.5 pl-10 pr-3.5 text-sm text-[#172B42] placeholder:text-[#64748B]/65 transition focus:border-[#103B78] focus:bg-white focus:ring-4 focus:ring-[#DCEEFF]/60 focus:outline-none"
                            />
                          </div>
                        </div>
                      </div>

                      {/* Message */}
                      <div>
                        <label
                          htmlFor="contact-message"
                          className="block text-xs font-semibold text-[#0D1F3C]"
                        >
                          Message
                        </label>
                        <textarea
                          id="contact-message"
                          rows={5}
                          value={form.message}
                          onChange={(e) => setForm({ ...form, message: e.target.value })}
                          placeholder="Tell us about the product, skincare routine, or documentation you are inquiring about..."
                          className="mt-1.5 w-full resize-y rounded-xl border border-[#E2E8F0] bg-[#FAF7F2]/60 px-3.5 py-3 text-sm leading-relaxed text-[#172B42] placeholder:text-[#64748B]/65 transition focus:border-[#103B78] focus:bg-white focus:ring-4 focus:ring-[#DCEEFF]/60 focus:outline-none"
                        />
                      </div>

                      {error && (
                        <p className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700">
                          {error}
                        </p>
                      )}
                    </div>

                    {/* Submit Action & Prototype Note */}
                    <div className="flex flex-col gap-3 border-t border-[#E2E8F0] pt-5 sm:flex-row sm:items-center sm:justify-between">
                      <button
                        type="submit"
                        className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-[#0D1F3C] px-8 py-3.5 text-sm font-medium text-white shadow-[0_10px_24px_rgba(13,31,60,0.16)] transition hover:bg-[#103B78]"
                      >
                        <Send className="h-4 w-4" />
                        <span>Submit Demo Inquiry</span>
                      </button>

                      <p className="text-[11px] text-[#64748B]">
                        Validates locally — no email is transmitted.
                      </p>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
