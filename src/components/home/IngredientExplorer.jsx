import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { INGREDIENTS_SPOTLIGHT, getProductById } from '../../data/products'
import { useInViewReplay } from '../../hooks/useInViewReplay'

export default function IngredientExplorer() {
  const [sectionRef, visible] = useInViewReplay()
  const [selectedId, setSelectedId] = useState(INGREDIENTS_SPOTLIGHT[0].id)
  const active =
    INGREDIENTS_SPOTLIGHT.find((item) => item.id === selectedId) ||
    INGREDIENTS_SPOTLIGHT[0]

  const matchingProducts = active.productIds
    .map((id) => getProductById(id))
    .filter(Boolean)

  return (
    <section
      ref={sectionRef}
      className="bg-white py-16 sm:py-22 border-y border-[#E2E8F0]"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C5A047]">
            Ingredient Spotlight
          </p>
          <h2 className="section-heading mt-2">
            Formulations Guided by Packaging Transparency
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#64748B]">
            Select an ingredient listed on Univoc Pharma product packaging to view its role and the products in which it appears.
          </p>
        </div>

        <div
          className={`mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 transition-all duration-700 ease-out ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
          }`}
        >
          {/* Ingredient Selector List */}
          <div className="grid grid-cols-2 gap-2.5 sm:gap-3 sm:grid-cols-3 lg:col-span-5 lg:grid-cols-2">
            {INGREDIENTS_SPOTLIGHT.map((item) => {
              const isSelected = item.id === active.id
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedId(item.id)}
                  className={`flex flex-col justify-between rounded-xl border p-3 sm:p-4 text-left transition ${
                    isSelected
                      ? 'border-[#0D1F3C] bg-[#0D1F3C] text-white shadow-sm'
                      : 'border-[#E2E8F0] bg-[#FAF7F2]/60 text-[#0D1F3C] hover:border-[#B8D8F3] hover:bg-white'
                  }`}
                >
                  <span
                    className={`text-[10px] font-semibold uppercase tracking-[0.12em] sm:tracking-[0.14em] ${
                      isSelected ? 'text-[#C5A047]' : 'text-[#64748B]'
                    }`}
                  >
                    {item.role}
                  </span>
                  <span className="mt-1.5 sm:mt-2 font-serif-display text-lg sm:text-2xl font-medium break-words">
                    {item.name}
                  </span>
                </button>
              )
            })}
          </div>

          {/* Active Ingredient Details + Matching Products */}
          <div
            className="flex flex-col justify-between rounded-2xl border border-[#E2E8F0] p-6 sm:p-8 lg:col-span-7 transition-colors duration-300"
            style={{ backgroundColor: active.tone }}
          >
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#103B78]">
                {active.role}
              </p>
              <h3 className="mt-1.5 font-serif-display text-3xl sm:text-4xl font-medium text-[#0D1F3C]">
                {active.name}
              </h3>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#172B42]/80">
                {active.summary}
              </p>
            </div>

            <div className="mt-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#64748B]">
                Products Listing {active.name}
              </p>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {matchingProducts.map((product) => (
                  <Link
                    key={product.id}
                    to={`/product/${product.slug}`}
                    className="group flex items-center gap-3.5 rounded-xl border border-[#E2E8F0] bg-white p-3 transition hover:border-[#103B78]"
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      loading="lazy"
                      className="h-14 w-14 shrink-0 rounded-lg object-cover bg-[#FAF7F2]"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-semibold text-[#0D1F3C] group-hover:text-[#103B78]">
                        {product.name}
                      </p>
                      <p className="text-xs text-[#64748B]">
                        {product.category} {product.size ? `• ${product.size}` : ''}
                      </p>
                    </div>
                    <ArrowRight className="h-4 w-4 shrink-0 text-[#64748B] transition-transform group-hover:translate-x-0.5 group-hover:text-[#0D1F3C]" />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
