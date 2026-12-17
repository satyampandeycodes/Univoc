import { Link } from 'react-router-dom'
import { ArrowRight, FileText } from 'lucide-react'
import logoImg from '../../assets/logo/univoc-logo-transparent.png'
import { getProductById } from '../../data/products'
import { useInViewReplay } from '../../hooks/useInViewReplay'

export default function AboutAndBusinessPreview() {
  const [aboutRef, aboutVisible] = useInViewReplay()
  const [businessRef, businessVisible] = useInViewReplay()
  const soapBox = getProductById('kojic-acid-brightening-soap')
  const serum = getProductById('rice-essence-face-serum')

  return (
    <>
      {/* Section H — About Univoc Pharma */}
      <section ref={aboutRef} className="bg-[#FAF7F2] py-16 sm:py-22 border-t border-[#E2E8F0]">
        <div
          className={`mx-auto grid max-w-[1380px] grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:px-10 transition-all duration-700 ease-out ${
            aboutVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
          }`}
        >
          <div className="lg:col-span-6 space-y-5">
            <img
              src={logoImg}
              alt="Univoc Pharma"
              className="h-10 w-auto object-contain"
              loading="lazy"
            />
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C5A047]">
              About Univoc Pharma
            </p>
            <h2 className="section-heading">Care in Every Detail.</h2>
            <p className="text-sm sm:text-base leading-relaxed text-[#172B42]/80">
              Univoc Pharma brings together everyday skincare, personal care, and wellness products across three dedicated categories: Face Care, Body Care, and Wellness. Each formulation is presented with clear ingredient visibility and cohesive clinical-inspired packaging.
            </p>
            <div className="pt-2">
              <Link
                to="/about"
                className="inline-flex items-center gap-2 rounded-full border border-[#0D1F3C] px-6 py-2.5 text-sm font-medium text-[#0D1F3C] transition hover:bg-[#0D1F3C] hover:text-white"
              >
                <span>Learn About Univoc Pharma</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:col-span-6">
            {serum && (
              <div className="overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white p-1.5 sm:p-2">
                <img
                  src={serum.gallery[1]?.src || serum.image}
                  alt="Univoc Pharma Rice Essence Face Serum presentation"
                  loading="lazy"
                  className="h-44 sm:h-64 lg:h-72 w-full rounded-xl object-cover"
                />
              </div>
            )}
            {soapBox && (
              <div className="mt-4 sm:mt-6 overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white p-1.5 sm:p-2">
                <img
                  src={soapBox.gallery[1]?.src || soapBox.image}
                  alt="Univoc Pharma Kojic Acid Brightening Soap packaging"
                  loading="lazy"
                  className="h-44 sm:h-64 lg:h-72 w-full rounded-xl object-cover"
                />
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Section I — Discreet Business Information */}
      <section ref={businessRef} className="bg-white py-14 border-y border-[#E2E8F0]">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
          <div
            className={`flex flex-col items-start justify-between gap-6 rounded-2xl border border-[#E2E8F0] bg-[#FAF7F2] p-5 sm:flex-row sm:items-center sm:p-10 transition-all duration-700 ease-out ${
              businessVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
            }`}
          >
            <div className="max-w-2xl space-y-2">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#103B78]">
                <FileText className="h-4 w-4 text-[#C5A047]" />
                <span>Partner Documentation</span>
              </div>
              <h2 className="font-serif-display text-3xl sm:text-4xl font-medium text-[#0D1F3C]">
                Explore the Univoc Pharma Business Plan
              </h2>
              <p className="text-sm text-[#64748B]">
                Review the joining packages and structured informational overview prepared for prospective partners, subject to company confirmation and applicable compliance terms.
              </p>
            </div>

            <Link
              to="/business-plan"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#0D1F3C] px-7 py-3.5 text-sm font-medium text-white transition hover:bg-[#103B78]"
            >
              <span>View Business Plan</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
