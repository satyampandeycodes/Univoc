import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import logoImg from '../assets/logo/univoc-logo-transparent.png'
import aboutHeroBg from '../assets/about/about-hero-bg.jpg'
import { PRODUCTS } from '../data/products'
import { CATEGORIES } from '../data/categories'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

export default function About() {
  useDocumentTitle(
    'About Us | Univoc Pharma',
    'Learn about Univoc Pharma skincare, personal care, and wellness collections.'
  )

  return (
    <main className="min-h-screen bg-[#FAF7F2] pb-20">
      <section className="relative overflow-hidden border-b border-[#CBDCEB] bg-white py-14 sm:py-20 shadow-[0_6px_24px_rgba(13,31,60,0.03)]">
        {/* Background photography + contrast-preserving editorial light overlay */}
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <img
            src={aboutHeroBg}
            alt=""
            loading="eager"
            className="h-full w-full object-cover object-right md:object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-white/95 via-white/85 to-white/70 md:from-white/95 md:via-white/75 md:to-white/20" />
          <div className="absolute inset-0 bg-gradient-to-b from-white/25 via-transparent to-white/30" />
        </div>

        <div className="relative z-10 mx-auto max-w-[1160px] px-5 sm:px-8">
          <img
            src={logoImg}
            alt="Univoc Pharma"
            className="h-12 w-auto object-contain"
          />
          <p className="mt-6 text-sm sm:text-base font-semibold uppercase tracking-[0.2em] text-[#B48A2E]">
            About Univoc Pharma
          </p>
          <h1 className="hero-headline mt-2.5 text-[2.35rem] sm:text-[3.5rem] lg:text-[4.65rem]">
            Care in Every Detail.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#172B42]/85">
            Univoc Pharma presents a focused range of skincare, personal care, and wellness formulations spanning Face Care, Body Care, and Wellness. Every product is designed with clean packaging clarity and transparent listing of key packaging ingredients.
          </p>
        </div>
      </section>

      {/* Distinct soft ice-tinted section band for clear visual separation */}
      <section className="border-b border-[#E2E8F0] bg-gradient-to-b from-[#EDF4FC] via-[#F4F8FD] to-[#FAF7F2] py-14 sm:py-16">
        <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
          <h2 className="section-heading">Our Three Core Categories</h2>
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {CATEGORIES.map((cat) => (
              <div
                key={cat.id}
                className="rounded-2xl border border-[#DCE6F2] bg-white p-6 shadow-[0_8px_24px_rgba(13,31,60,0.03)]"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#103B78]">
                  {cat.name}
                </p>
                <p className="mt-2 font-serif-display text-2xl font-medium text-[#0D1F3C]">
                  {cat.tagline}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#64748B]">
                  {cat.description}
                </p>
                <Link
                  to={`/shop?category=${cat.slug}`}
                  className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#103B78] hover:underline"
                >
                  <span>Browse {cat.name}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1160px] px-5 pt-14 sm:px-8">
        <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 sm:p-8">
          <h2 className="font-serif-display text-3xl font-medium text-[#0D1F3C]">
            Current Prototype Catalogue
          </h2>
          <p className="mt-2 text-sm text-[#64748B]">
            This client presentation showcases the six core Univoc Pharma formulations using authentic brand photography and packaging specifications.
          </p>
          <div className="mt-6 grid grid-cols-2 gap-3.5 sm:gap-5 md:grid-cols-3">
            {PRODUCTS.map((p) => (
              <Link
                key={p.id}
                to={`/product/${p.slug}`}
                className="group flex flex-col rounded-xl border border-[#E2E8F0] bg-white p-3 sm:p-3.5 transition hover:border-[#103B78] hover:shadow-sm"
              >
                <div className="h-32 min-[360px]:h-36 sm:h-44 lg:h-48 w-full overflow-hidden rounded-lg bg-[#FAF7F2]/80 p-2">
                  <img
                    src={p.image}
                    alt={p.name}
                    loading="lazy"
                    className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <p className="mt-2.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#103B78]">
                  {p.category}
                </p>
                <p className="mt-0.5 font-serif-display text-base sm:text-lg font-medium leading-snug text-[#0D1F3C] group-hover:text-[#103B78] line-clamp-2">
                  {p.shortName}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
