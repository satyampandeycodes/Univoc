import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { X, Heart, ShoppingBag, ArrowRight, Minus, Plus } from 'lucide-react'
import { useStore } from '../../context/StoreContext'
import { formatDemoPrice } from '../../utils/formatters'

export default function QuickViewModal() {
  const {
    quickViewProduct,
    setQuickViewProduct,
    addToCart,
    toggleWishlist,
    isWishlisted,
  } = useStore()
  const [qty, setQty] = useState(1)

  useEffect(() => {
    setQty(1)
  }, [quickViewProduct])

  useEffect(() => {
    if (!quickViewProduct) return
    const onKey = (e) => {
      if (e.key === 'Escape') setQuickViewProduct(null)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [quickViewProduct, setQuickViewProduct])

  if (!quickViewProduct) return null

  const wishlisted = isWishlisted(quickViewProduct.id)

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center bg-[#0D1F3C]/45 p-4 backdrop-blur-xs"
      onClick={() => setQuickViewProduct(null)}
      role="dialog"
      aria-modal="true"
      aria-label={`Quick view ${quickViewProduct.name}`}
    >
      <div
        className="relative grid max-h-[90dvh] w-full max-w-3xl grid-cols-1 overflow-y-auto rounded-2xl border border-[#E2E8F0] bg-white shadow-2xl md:grid-cols-2"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={() => setQuickViewProduct(null)}
          aria-label="Close quick view"
          className="absolute right-3.5 top-3.5 z-10 flex h-8 w-8 items-center justify-center rounded-full border border-[#E2E8F0] bg-white text-[#0D1F3C] hover:bg-[#FAF7F2]"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Image */}
        <div
          className="flex items-center justify-center p-5 sm:p-6"
          style={{ backgroundColor: quickViewProduct.theme.surface }}
        >
          <img
            src={quickViewProduct.image}
            alt={quickViewProduct.name}
            className="max-h-52 sm:max-h-72 w-full rounded-xl object-contain"
          />
        </div>

        {/* Details */}
        <div className="flex flex-col justify-between p-6 sm:p-7">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#103B78]">
              {quickViewProduct.category} {quickViewProduct.size ? `• ${quickViewProduct.size}` : ''}
            </p>
            <h2 className="mt-1.5 font-serif-display text-2xl font-medium text-[#0D1F3C]">
              {quickViewProduct.name}
            </h2>

            <div className="mt-3 flex items-baseline gap-2">
              <span className="text-xl font-semibold text-[#0D1F3C]">
                {formatDemoPrice(quickViewProduct.demoPrice)}
              </span>
              <span className="rounded bg-[#FAF7F2] px-2 py-0.5 text-[11px] font-medium text-[#64748B]">
                Indicative Demo Price
              </span>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-[#64748B]">
              {quickViewProduct.shortDescription}
            </p>

            <div className="mt-4">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#0D1F3C]">
                Listed Ingredients
              </p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {quickViewProduct.ingredients.map((ing) => (
                  <span
                    key={ing}
                    className="rounded-full border border-[#E2E8F0] bg-[#FAF7F2] px-2.5 py-1 text-xs text-[#172B42]"
                  >
                    {ing}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-6 space-y-3 border-t border-[#E2E8F0] pt-5">
            <div className="flex items-center gap-3">
              <div className="inline-flex items-center rounded-full border border-[#E2E8F0] bg-[#FAF7F2] px-2 py-1">
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  className="p-1 text-[#0D1F3C]"
                  aria-label="Decrease quantity"
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <span className="w-8 text-center text-sm font-medium text-[#0D1F3C]">{qty}</span>
                <button
                  type="button"
                  onClick={() => setQty((q) => q + 1)}
                  className="p-1 text-[#0D1F3C]"
                  aria-label="Increase quantity"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => {
                  addToCart(quickViewProduct.id, qty, true)
                  setQuickViewProduct(null)
                }}
                className="flex flex-1 items-center justify-center gap-2 rounded-full bg-[#0D1F3C] px-5 py-2.5 text-sm font-medium text-white transition hover:bg-[#103B78]"
              >
                <ShoppingBag className="h-4 w-4" />
                Add to Bag
              </button>

              <button
                type="button"
                onClick={() => toggleWishlist(quickViewProduct.id)}
                aria-label="Toggle wishlist"
                className={`flex h-10 w-10 items-center justify-center rounded-full border transition ${
                  wishlisted
                    ? 'border-[#0D1F3C] bg-[#0D1F3C] text-white'
                    : 'border-[#E2E8F0] text-[#0D1F3C] hover:bg-[#FAF7F2]'
                }`}
              >
                <Heart className={`h-4 w-4 ${wishlisted ? 'fill-current' : ''}`} />
              </button>
            </div>

            <Link
              to={`/product/${quickViewProduct.slug}`}
              onClick={() => setQuickViewProduct(null)}
              className="flex w-full items-center justify-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#103B78] hover:underline"
            >
              View Full Product Details
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
