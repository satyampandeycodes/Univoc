import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { PRODUCTS } from '../../data/products'
import ProductCard from '../products/ProductCard'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'

export default function FeaturedProducts() {
  const gridRef = useRef(null)
  const reducedMotion = usePrefersReducedMotion()
  const [visible, setVisible] = useState(reducedMotion)

  useEffect(() => {
    if (reducedMotion || visible) return
    const el = gridRef.current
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
    <section className="bg-white py-16 sm:py-22 border-y border-[#E2E8F0]">
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#103B78]">
              Featured Products
            </p>
            <h2 className="section-heading mt-2">
              Discover the Univoc Collection
            </h2>
            <p className="mt-2 max-w-xl text-sm text-[#64748B]">
              Six formulations spanning facial skincare, body care, and herbal wellness. Displayed prices are indicative demo values.
            </p>
          </div>
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 rounded-full border border-[#E2E8F0] bg-[#FAF7F2] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#0D1F3C] transition hover:border-[#103B78] hover:bg-[#DCEEFF]/40"
          >
            <span>Shop All 6 Products</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div
          ref={gridRef}
          className={`mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 transition-all duration-700 ease-out ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
          }`}
        >
          {PRODUCTS.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  )
}
