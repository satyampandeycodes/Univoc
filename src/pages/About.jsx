import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import logoImg from '../assets/logo/univoc-logo-transparent.png'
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
      <section className="border-b border-[#E2E8F0] bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
          <img
            src={logoImg}
            alt="Univoc Pharma"
            className="h-12 w-auto object-contain"
          />
          <p className="mt-6 text-xs font-semibold uppercase tracking-[0.18em] text-[#C5A047]">
            About Univoc Pharma
          </p>
          <h1 className="hero-headline mt-2">Care in Every Detail.</h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#172B42]/80">
            Univoc Pharma presents a focused range of skincare, personal care, and wellness formulations spanning Face Care, Body Care, and Wellness. Every product is designed with clean packaging clarity and transparent listing of key packaging ingredients.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-[1160px] px-5 pt-14 sm:px-8">
        <h2 className="section-heading">Our Three Core Categories</h2>
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          {CATEGORIES.map((cat) => (
            <div
              key={cat.id}
              className="rounded-2xl border border-[#E2E8F0] bg-white p-6"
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

        <div className="mt-14 rounded-2xl border border-[#E2E8F0] bg-white p-8">
          <h2 className="font-serif-display text-3xl font-medium text-[#0D1F3C]">
            Current Prototype Catalogue
          </h2>
          <p className="mt-2 text-sm text-[#64748B]">
            This client presentation showcases the six core Univoc Pharma formulations using authentic brand photography and packaging specifications.
          </p>
          <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {PRODUCTS.map((p) => (
              <Link
                key={p.id}
                to={`/product/${p.slug}`}
                className="group rounded-xl border border-[#E2E8F0] p-2 transition hover:border-[#103B78]"
              >
                <img
                  src={p.image}
                  alt={p.name}
                  loading="lazy"
                  className="aspect-square w-full rounded-lg object-cover"
                />
                <p className="mt-2 text-xs font-medium text-[#0D1F3C] group-hover:text-[#103B78] line-clamp-2">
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
