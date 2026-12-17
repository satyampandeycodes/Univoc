import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { getProductById } from '../../data/products'
import { formatDemoPrice } from '../../utils/formatters'
import { useInViewReplay } from '../../hooks/useInViewReplay'

export function PersonalCareCollection() {
  const [sectionRef, visible] = useInViewReplay()
  const soap = getProductById('kojic-acid-brightening-soap')
  const lotion = getProductById('floral-luxe-body-lotion')

  return (
    <section ref={sectionRef} className="bg-[#FAF7F2] py-16 sm:py-22">
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C5A047]">
              Personal Care Collection
            </p>
            <h2 className="section-heading mt-2">
              Bath &amp; Body Rituals in Ivory &amp; Pastel Blue
            </h2>
          </div>
          <Link
            to="/shop?category=body-care"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#103B78] hover:text-[#0D1F3C]"
          >
            <span>Shop Body Care</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div
          className={`mt-10 grid grid-cols-1 gap-8 lg:grid-cols-2 transition-all duration-700 ease-out ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
          }`}
        >
          {/* Kojic Acid Brightening Soap — Ivory, Warm Beige & Subtle Gold */}
          {soap && (
            <article className="group grid grid-cols-1 overflow-hidden rounded-2xl border border-[#E6DAC4] bg-[#FDFBF7] sm:grid-cols-12">
              <div className="sm:col-span-6 overflow-hidden bg-[#F5EFE4]">
                <img
                  src={soap.image}
                  alt={soap.name}
                  loading="lazy"
                  className="h-full w-full min-h-[260px] object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-col justify-between p-6 sm:col-span-6 sm:p-7">
                <div>
                  <span className="inline-block h-0.5 w-10 bg-[#C5A047]" aria-hidden="true" />
                  <p className="mt-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#9A7A2E]">
                    Body Care • Soap Bar
                  </p>
                  <h3 className="mt-1.5 font-serif-display text-2xl sm:text-3xl font-medium text-[#0D1F3C]">
                    {soap.name}
                  </h3>
                  <p className="mt-3 text-xs leading-relaxed text-[#64748B]">
                    Listed packaging ingredients: {soap.ingredients.join(', ')}.
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-[#E6DAC4]/80 pt-4">
                  <span className="text-sm font-semibold text-[#0D1F3C]">
                    {formatDemoPrice(soap.demoPrice)}{' '}
                    <span className="text-[11px] font-normal text-[#64748B]">(Demo)</span>
                  </span>
                  <Link
                    to={`/product/${soap.slug}`}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#0D1F3C] px-4 py-2 text-xs font-medium text-white transition hover:bg-[#103B78]"
                  >
                    <span>View Product</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </article>
          )}

          {/* Floral Luxe Perfume Body Lotion — Pastel Blue & White */}
          {lotion && (
            <article className="group grid grid-cols-1 overflow-hidden rounded-2xl border border-[#CBE0F5] bg-white sm:grid-cols-12">
              <div className="sm:col-span-6 overflow-hidden bg-[#E8F2FC]">
                <img
                  src={lotion.image}
                  alt={lotion.name}
                  loading="lazy"
                  className="h-full w-full min-h-[260px] object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-col justify-between p-6 sm:col-span-6 sm:p-7">
                <div>
                  <span className="inline-block h-0.5 w-10 bg-[#103B78]" aria-hidden="true" />
                  <p className="mt-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#103B78]">
                    Body Care • {lotion.size}
                  </p>
                  <h3 className="mt-1.5 font-serif-display text-2xl sm:text-3xl font-medium text-[#0D1F3C]">
                    {lotion.name}
                  </h3>
                  <p className="mt-3 text-xs leading-relaxed text-[#64748B]">
                    Listed packaging ingredients: {lotion.ingredients.join(', ')}.
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-[#E2E8F0] pt-4">
                  <span className="text-sm font-semibold text-[#0D1F3C]">
                    {formatDemoPrice(lotion.demoPrice)}{' '}
                    <span className="text-[11px] font-normal text-[#64748B]">(Demo)</span>
                  </span>
                  <Link
                    to={`/product/${lotion.slug}`}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#103B78] px-4 py-2 text-xs font-medium text-white transition hover:bg-[#0D1F3C]"
                  >
                    <span>View Product</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </article>
          )}
        </div>
      </div>
    </section>
  )
}

export function WellnessCollectionBanner() {
  const [sectionRef, visible] = useInViewReplay()
  const syrup = getProductById('herbal-heartcare-syrup')
  if (!syrup) return null

  return (
    <section ref={sectionRef} className="bg-white py-14 sm:py-18 border-t border-[#E2E8F0]">
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
        <div
          className={`relative overflow-hidden rounded-3xl bg-[#0D1F3C] text-white transition-all duration-700 ease-out ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
          }`}
        >
          {/* Subtle gold accent border bar */}
          <div className="h-1 w-full bg-[#C5A047]" aria-hidden="true" />

          <div className="grid grid-cols-1 items-center gap-8 p-7 sm:p-10 lg:grid-cols-12 lg:p-12">
            <div className="lg:col-span-7 space-y-4">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C5A047]">
                Wellness Collection • {syrup.size}
              </p>
              <h2 className="font-serif-display text-3xl sm:text-5xl font-medium leading-tight text-white">
                {syrup.name}
              </h2>
              <p className="max-w-xl text-sm sm:text-base leading-relaxed text-[#DCEEFF]/85">
                Presented in a 500 ml bottle with gold seal detailing and a matching navy, white, and gold outer carton. Approved usage directions and packaging notes remain subject to company documentation.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-3">
                <Link
                  to={`/product/${syrup.slug}`}
                  className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3 text-sm font-semibold text-[#0D1F3C] transition hover:bg-[#DCEEFF]"
                >
                  <span>View Product</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <span className="text-sm text-[#B8D8F3]">
                  Net Volume: {syrup.size} • {formatDemoPrice(syrup.demoPrice)} (Demo)
                </span>
              </div>
            </div>

            <div className="lg:col-span-5 flex justify-center">
              <div className="overflow-hidden rounded-2xl bg-white p-3 shadow-2xl max-w-[340px] w-full">
                <img
                  src={syrup.image}
                  alt={`${syrup.name} ${syrup.size}`}
                  loading="lazy"
                  className="h-72 sm:h-80 w-full rounded-xl object-contain"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
