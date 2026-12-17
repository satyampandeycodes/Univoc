import { useState } from 'react'
import { ChevronDown, Mail, CheckCircle2 } from 'lucide-react'
import { useInViewReplay } from '../../hooks/useInViewReplay'

const FAQS = [
  {
    q: 'How can I explore the Univoc Pharma product catalogue?',
    a: 'You can browse all six Univoc Pharma products from the Featured Collection, explore by category (Face Care, Body Care, or Wellness), or open the Shop All page to search by name, filter by category and demo price range, and sort results.',
  },
  {
    q: 'Where can I check product ingredients?',
    a: 'Every product card, Quick View modal, Ingredient Spotlight section, and Product Detail page lists the ingredients shown on the product packaging. You can also search directly by ingredient name in the search overlay.',
  },
  {
    q: 'How does the shopping cart work in this prototype?',
    a: 'Adding a product opens the slide-out shopping bag drawer where you can adjust quantities, remove items, and view your demo subtotal. Cart and wishlist selections are saved in your browser via LocalStorage.',
  },
  {
    q: 'How do I check an order placed in the prototype?',
    a: 'Completing the Demo Checkout generates a sample confirmation ID and records the demonstration order inside the Customer Account Preview under Demo Orders. No real payment or server submission occurs.',
  },
  {
    q: 'Where can I find membership package and business plan information?',
    a: 'Visit the dedicated Business Plan page from the top navigation bar or the homepage partner section to review the 1,000 BV, 2,500 BV, 5,000 BV, and Education Package (₹12,500 / 3,000 BV) information, subject to company confirmation.',
  },
  {
    q: 'How do I contact Univoc Pharma regarding this presentation?',
    a: 'Navigate to the Contact page using the top menu or footer to preview the inquiry form interface. Official company contact details will be added upon final launch.',
  },
]

export default function FaqAndNewsletter() {
  const [faqRef, faqVisible] = useInViewReplay()
  const [newsRef, newsVisible] = useInViewReplay()
  const [openIndex, setOpenIndex] = useState(0)
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')

  const handleNewsletter = (e) => {
    e.preventDefault()
    const trimmed = email.trim()
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setError('Please enter a valid email address.')
      return
    }
    setError('')
    setSubmitted(true)
    setEmail('')
  }

  return (
    <>
      {/* Section J — FAQs */}
      <section ref={faqRef} className="bg-white py-16 sm:py-22">
        <div
          className={`mx-auto max-w-[960px] px-5 sm:px-8 transition-all duration-700 ease-out ${
            faqVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
          }`}
        >
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#103B78]">
              Frequently Asked Questions
            </p>
            <h2 className="section-heading mt-2">Helpful Prototype Answers</h2>
          </div>

          <div className="mt-10 divide-y divide-[#E2E8F0] border-y border-[#E2E8F0]">
            {FAQS.map((item, idx) => {
              const isOpen = openIndex === idx
              return (
                <div key={item.q}>
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 py-5 text-left"
                  >
                    <span className="font-serif-display text-xl sm:text-2xl font-medium text-[#0D1F3C]">
                      {item.q}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#103B78] transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="pb-5 pr-8 text-sm leading-relaxed text-[#64748B]">
                      {item.a}
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Section K — Newsletter */}
      <section ref={newsRef} className="bg-[#DCEEFF]/55 py-14 sm:py-18 border-t border-[#B8D8F3]/70">
        <div
          className={`mx-auto max-w-[760px] px-5 text-center sm:px-8 transition-all duration-700 ease-out ${
            newsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
          }`}
        >
          <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#103B78] shadow-xs">
            <Mail className="h-5 w-5" />
          </div>
          <h2 className="section-heading mt-4">Stay Updated with Univoc Pharma</h2>
          <p className="mt-2 text-sm text-[#172B42]/80">
            Preview the newsletter sign-up experience for upcoming skincare and wellness announcements.
          </p>

          {submitted ? (
            <div className="mx-auto mt-6 inline-flex items-center gap-2 rounded-full border border-[#B8D8F3] bg-white px-6 py-3 text-sm font-medium text-[#0D1F3C]">
              <CheckCircle2 className="h-4 w-4 text-[#C5A047]" />
              <span>Demo preview submitted — no email was transmitted or stored on a server.</span>
            </div>
          ) : (
            <form
              onSubmit={handleNewsletter}
              noValidate
              className="mx-auto mt-6 flex max-w-md flex-col gap-2.5 sm:flex-row"
            >
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="newsletter-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                className="flex-1 rounded-full border border-[#B8D8F3] bg-white px-5 py-3 text-sm text-[#172B42] placeholder:text-[#64748B]/75 focus:border-[#103B78] focus:outline-none"
              />
              <button
                type="submit"
                className="rounded-full bg-[#0D1F3C] px-7 py-3 text-sm font-medium text-white transition hover:bg-[#103B78]"
              >
                Subscribe
              </button>
            </form>
          )}

          {error && <p className="mt-2 text-xs text-red-700">{error}</p>}

          <p className="mt-3 text-[11px] text-[#64748B]">
            Prototype notice: This demonstration form validates locally and does not send or store subscriptions on a server.
          </p>
        </div>
      </section>
    </>
  )
}
