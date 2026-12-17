import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { getProductById } from '../../data/products'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'

export default function RiceWaterSpotlight() {
  const sectionRef = useRef(null)
  const reducedMotion = usePrefersReducedMotion()
  const [visible, setVisible] = useState(reducedMotion)

  const faceWash = getProductById('rice-water-face-wash')
  const faceSerum = getProductById('rice-essence-face-serum')
  const moisturizer = getProductById('brightening-gel-moisturizer')
  const trio = [faceWash, faceSerum, moisturizer].filter(Boolean)

  useEffect(() => {
    if (reducedMotion || visible) return
    const el = sectionRef.current
    if (!el || typeof IntersectionObserver === 'undefined') {
      setVisible(true)
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight) {
            setVisible(true)
            observer.disconnect()
            break
          }
        }
      },
      { rootMargin: '100px 0px', threshold: 0.02 }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [reducedMotion, visible])

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-gradient-to-br from-[#EDF5FE] via-[#DCEEFF]/70 to-[#FFFFFF] py-16 sm:py-22"
    >
      <div className="mx-auto grid max-w-[1380px] grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:px-10">
        {/* Product Trio Visuals */}
        <div
          className={`grid grid-cols-1 gap-4 sm:grid-cols-3 lg:col-span-7 transition-all duration-700 ease-out ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          {trio.map((product) => (
            <Link
              key={product.id}
              to={`/product/${product.slug}`}
              className="group flex flex-col overflow-hidden rounded-2xl border border-[#B8D8F3]/80 bg-white p-3 transition hover:border-[#103B78]/40 hover:shadow-lg"
            >
              <div className="aspect-[4/4.5] overflow-hidden rounded-xl bg-[#F4F9FF]">
                <img
                  src={product.image}
                  alt={product.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="pt-3 pb-1">
                <p className="text-[10px] font-semibold uppercase tracking-widest text-[#103B78]">
                  {product.size}
                </p>
                <h3 className="mt-1 font-serif-display text-lg font-medium text-[#0D1F3C] leading-snug">
                  {product.shortName}
                </h3>
              </div>
            </Link>
          ))}
        </div>

        {/* Editorial Copy */}
        <div
          className={`lg:col-span-5 lg:pl-4 transition-all duration-700 delay-100 ease-out ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
          }`}
        >
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#103B78]">
            Facial Skincare Trio
          </p>
          <h2 className="section-heading mt-2">
            Discover the Rice Water Collection
          </h2>
          <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#172B42]/80">
            Designed around Rice Water, Rice Essence, and Niacinamide, the Univoc Pharma facial care trio brings together our 100 ml Face Wash, 30 ml Niacinamide 5% Face Serum, and 50 g Brightening Gel Moisturizer for a cohesive everyday routine.
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            {['Rice Water', 'Rice Essence', 'Niacinamide'].map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-[#B8D8F3] bg-white px-3.5 py-1 text-xs font-medium text-[#0D1F3C]"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="mt-8">
            <Link
              to="/shop?category=face-care"
              className="group inline-flex items-center gap-2.5 rounded-full bg-[#0D1F3C] px-7 py-3.5 text-sm font-medium text-white transition hover:bg-[#103B78]"
            >
              <span>Explore Collection</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
