import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { CATEGORIES } from '../../data/categories'
import { getProductById } from '../../data/products'
import { useInViewReplay } from '../../hooks/useInViewReplay'

const CATEGORY_IMAGES = {
  'face-care': 'rice-water-face-wash',
  'body-care': 'floral-luxe-body-lotion',
  wellness: 'herbal-heartcare-syrup',
}

export default function CategoryShowcase() {
  const [sectionRef, visible] = useInViewReplay()

  return (
    <section ref={sectionRef} className="bg-[#FAF7F2] py-16 sm:py-20">
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C5A047]">
              Shop by Category
            </p>
            <h2 className="section-heading mt-2">
              Find Your Everyday Essentials
            </h2>
          </div>
          <Link
            to="/shop"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#103B78] hover:text-[#0D1F3C]"
          >
            <span>View Full Catalogue</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div
          className={`mt-10 grid grid-cols-1 gap-6 md:grid-cols-3 transition-all duration-700 ease-out ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
          }`}
        >
          {CATEGORIES.map((category) => {
            const sampleProduct = getProductById(CATEGORY_IMAGES[category.id])
            return (
              <Link
                key={category.id}
                to={`/shop?category=${category.slug}`}
                className="group relative flex flex-col overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white transition-all duration-300 hover:border-[#B8D8F3] hover:shadow-[0_16px_38px_rgba(13,31,60,0.08)]"
              >
                <div className="aspect-[4/3.6] overflow-hidden bg-[#FAF7F2]/60">
                  {sampleProduct && (
                    <img
                      src={sampleProduct.image}
                      alt={`${category.name} — ${sampleProduct.name}`}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                  )}
                </div>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <h3 className="font-serif-display text-2xl font-medium text-[#0D1F3C]">
                      {category.name}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#64748B]">
                      {category.tagline}
                    </p>
                  </div>

                  <div className="mt-5 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#103B78] transition-transform duration-300 group-hover:translate-x-1">
                    <span>Explore {category.name}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </div>
                </div>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}
