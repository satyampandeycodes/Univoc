import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import {
  ChevronRight,
  Heart,
  Minus,
  Plus,
  ShoppingBag,
  ZoomIn,
  Info,
} from 'lucide-react'
import {
  PRODUCTS,
  getProductById,
  getProductBySlug,
} from '../data/products'
import { useStore } from '../context/StoreContext'
import { formatDemoPrice } from '../utils/formatters'
import ProductCard from '../components/products/ProductCard'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

export default function ProductDetails() {
  const { slug } = useParams()
  const navigate = useNavigate()
  const product = getProductBySlug(slug)

  const {
    addToCart,
    toggleWishlist,
    isWishlisted,
    recentlyViewed,
    markRecentlyViewed,
  } = useStore()

  const [selectedImageIdx, setSelectedImageIdx] = useState(0)
  const [quantity, setQuantity] = useState(1)
  const [zoomed, setZoomed] = useState(false)
  const [zoomPos, setZoomPos] = useState({ x: 50, y: 50 })

  useDocumentTitle(
    product ? `${product.name} | Univoc Pharma` : 'Product Not Found | Univoc Pharma',
    product?.shortDescription || 'Univoc Pharma product details.'
  )

  useEffect(() => {
    setSelectedImageIdx(0)
    setQuantity(1)
    setZoomed(false)
    if (product) {
      markRecentlyViewed(product.id)
    }
  }, [product, markRecentlyViewed])

  if (!product) {
    return (
      <main className="mx-auto max-w-2xl px-6 py-24 text-center">
        <h1 className="section-heading">Product Not Found</h1>
        <p className="mt-3 text-sm text-[#64748B]">
          The requested Univoc Pharma product could not be located.
        </p>
        <Link
          to="/shop"
          className="mt-6 inline-block rounded-full bg-[#0D1F3C] px-7 py-3 text-sm font-medium text-white"
        >
          Return to Shop
        </Link>
      </main>
    )
  }

  const gallery = product.gallery || [{ src: product.image, alt: product.name }]
  const activeImage = gallery[selectedImageIdx] || gallery[0]
  const wishlisted = isWishlisted(product.id)

  const relatedProducts = PRODUCTS.filter(
    (p) => p.id !== product.id && p.categorySlug === product.categorySlug
  ).slice(0, 4)

  const recentProducts = recentlyViewed
    .filter((id) => id !== product.id)
    .map((id) => getProductById(id))
    .filter(Boolean)
    .slice(0, 4)

  const handleMouseMove = (e) => {
    if (!zoomed) return
    const rect = e.currentTarget.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width) * 100
    const y = ((e.clientY - rect.top) / rect.height) * 100
    setZoomPos({ x, y })
  }

  const handleBuyNowDemo = () => {
    addToCart(product.id, quantity, false)
    navigate('/checkout')
  }

  return (
    <main className="min-h-screen bg-[#FAF7F2] pb-20">
      {/* Breadcrumb */}
      <div className="border-b border-[#E2E8F0] bg-white">
        <div className="mx-auto flex max-w-[1380px] items-center gap-1.5 px-5 py-4 text-xs text-[#64748B] sm:px-8 lg:px-10">
          <Link to="/" className="hover:text-[#0D1F3C]">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <Link to="/shop" className="hover:text-[#0D1F3C]">
            Shop
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <Link
            to={`/shop?category=${product.categorySlug}`}
            className="hover:text-[#0D1F3C]"
          >
            {product.category}
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="truncate font-medium text-[#0D1F3C]">{product.name}</span>
        </div>
      </div>

      {/* Main Product Section */}
      <div className="mx-auto max-w-[1380px] px-5 pt-8 sm:pt-10 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 items-stretch gap-6 sm:gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left: Gallery + Zoom Card */}
          <div className="lg:col-span-6 flex">
            <div className="flex h-full w-full flex-col justify-between gap-4 rounded-2xl border border-[#E2E8F0] bg-white p-4 sm:p-6">
              <div
                className="relative w-full flex-1 min-h-[280px] sm:min-h-[340px] lg:min-h-[330px] overflow-hidden rounded-xl border border-[#E2E8F0]/70 cursor-zoom-in"
                style={{ backgroundColor: product.theme?.surface || '#FAF7F2' }}
                onClick={() => setZoomed((z) => !z)}
                onMouseMove={handleMouseMove}
                onMouseLeave={() => setZoomed(false)}
                title="Click to toggle image zoom"
              >
                <img
                  src={activeImage.src}
                  alt={activeImage.alt}
                  className="absolute inset-0 h-full w-full object-contain p-3 sm:p-4 transition-transform duration-200"
                  style={
                    zoomed
                      ? {
                          transform: 'scale(1.85)',
                          transformOrigin: `${zoomPos.x}% ${zoomPos.y}%`,
                        }
                      : undefined
                  }
                />
                <span className="pointer-events-none absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full border border-[#E2E8F0] bg-white/95 px-3 py-1 text-[11px] font-medium text-[#0D1F3C] shadow-xs">
                  <ZoomIn className="h-3.5 w-3.5" />
                  {zoomed ? 'Click to reset' : 'Click to zoom'}
                </span>
              </div>

              {/* Gallery Thumbnail Options (3-4 Views) */}
              {gallery.length > 0 && (
                <div
                  className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 pt-1"
                  role="group"
                  aria-label="Product gallery views"
                >
                  {gallery.map((item, idx) => {
                    const isSelected = selectedImageIdx === idx
                    return (
                      <button
                        key={item.alt + idx}
                        type="button"
                        onClick={() => {
                          setSelectedImageIdx(idx)
                          setZoomed(false)
                        }}
                        aria-label={`View image ${idx + 1} of ${gallery.length}: ${item.alt}`}
                        aria-pressed={isSelected}
                        className={`h-[52px] w-[52px] min-[360px]:h-[60px] min-[360px]:w-[60px] sm:h-[74px] sm:w-[74px] shrink-0 overflow-hidden rounded-xl border p-1 transition-all duration-200 ${
                          isSelected
                            ? 'border-2 border-[#0D1F3C] bg-white ring-2 ring-[#DCEEFF] shadow-sm opacity-100 scale-[1.03]'
                            : 'border-[#E2E8F0] bg-[#FAF7F2]/80 opacity-70 hover:opacity-100 hover:border-[#103B78]/60 hover:bg-white'
                        }`}
                      >
                        <img
                          src={item.src}
                          alt={item.alt}
                          className="h-full w-full rounded-lg object-cover"
                        />
                      </button>
                    )
                  })}
                </div>
              )}
            </div>
          </div>

          {/* Right: Core Product Info & Actions */}
          <div className="lg:col-span-6 flex">
            <div className="flex h-full w-full flex-col justify-between rounded-2xl border border-[#E2E8F0] bg-white p-5 sm:p-8">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-[#DCEEFF] px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#103B78]">
                    {product.category}
                  </span>
                  {product.size && (
                    <span className="rounded-full border border-[#E2E8F0] bg-[#FAF7F2] px-3 py-1 text-[11px] font-medium text-[#172B42]">
                      {product.size}
                    </span>
                  )}
                </div>

                <h1 className="mt-4 font-serif-display text-3xl sm:text-4xl font-medium leading-tight text-[#0D1F3C]">
                  {product.name}
                </h1>

                <div className="mt-4 flex flex-wrap items-baseline gap-2.5">
                  <span className="text-2xl font-semibold text-[#0D1F3C]">
                    {formatDemoPrice(product.demoPrice)}
                  </span>
                  <span className="rounded-full border border-[#E2E8F0] bg-[#FAF7F2] px-2.5 py-0.5 text-[11px] font-medium text-[#64748B]">
                    Indicative Demo Price
                  </span>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-[#172B42]/80">
                  {product.shortDescription}
                </p>

                {/* Listed Ingredients */}
                <div className="mt-5">
                  <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#0D1F3C]">
                    Listed Ingredients
                  </h2>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {product.ingredients.map((ing) => (
                      <span
                        key={ing}
                        className="rounded-full border border-[#B8D8F3] bg-[#F4F9FF] px-3.5 py-1 text-xs font-medium text-[#0D1F3C]"
                      >
                        {ing}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Quantity & Purchase Actions */}
              <div className="mt-6 space-y-3 border-t border-[#E2E8F0] pt-6">
                <div className="flex flex-wrap items-center gap-3">
                  <div className="inline-flex shrink-0 items-center rounded-full border border-[#E2E8F0] bg-[#FAF7F2] px-3 py-1.5">
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      className="p-1 text-[#0D1F3C]"
                      aria-label="Decrease quantity"
                    >
                      <Minus className="h-4 w-4" />
                    </button>
                    <span className="w-10 text-center text-sm font-semibold text-[#0D1F3C]">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => q + 1)}
                      className="p-1 text-[#0D1F3C]"
                      aria-label="Increase quantity"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => addToCart(product.id, quantity, true)}
                    className="flex flex-1 min-w-[130px] sm:min-w-[150px] items-center justify-center gap-2 rounded-full bg-[#0D1F3C] px-5 sm:px-6 py-3 text-sm font-medium text-white transition hover:bg-[#103B78]"
                  >
                    <ShoppingBag className="h-4 w-4" />
                    <span>Add to Cart</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => toggleWishlist(product.id)}
                    aria-label={wishlisted ? 'Remove from wishlist' : 'Save to wishlist'}
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full border transition ${
                      wishlisted
                        ? 'border-[#0D1F3C] bg-[#0D1F3C] text-white'
                        : 'border-[#E2E8F0] text-[#0D1F3C] hover:bg-[#FAF7F2]'
                    }`}
                  >
                    <Heart className={`h-4 w-4 ${wishlisted ? 'fill-current' : ''}`} />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleBuyNowDemo}
                  className="w-full rounded-full border border-[#0D1F3C] bg-white py-3 text-sm font-semibold text-[#0D1F3C] transition hover:bg-[#FAF7F2]"
                >
                  Buy Now (Demo)
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Below-the-fold Detailed Specifications */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          <section className="rounded-2xl border border-[#E2E8F0] bg-white p-6 sm:p-7">
            <h2 className="font-serif-display text-2xl font-medium text-[#0D1F3C]">
              Product Overview
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#64748B]">
              {product.overview}
            </p>
          </section>

          <section className="rounded-2xl border border-[#E2E8F0] bg-white p-6 sm:p-7">
            <h2 className="font-serif-display text-2xl font-medium text-[#0D1F3C]">
              Packaging Information
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#64748B]">
              {product.packagingInfo}
            </p>
            <p className="mt-2 text-xs font-medium text-[#103B78]">
              Collection: {product.collection}
            </p>
          </section>

          <section className="rounded-2xl border border-[#E2E8F0] bg-white p-6 sm:p-7">
            <h2 className="font-serif-display text-2xl font-medium text-[#0D1F3C]">
              Listed Ingredients
            </h2>
            <ul className="mt-3 space-y-1.5 text-sm text-[#172B42]">
              {product.ingredients.map((ing) => (
                <li key={ing} className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#C5A047]" />
                  <span>{ing}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="rounded-2xl border border-[#E2E8F0] bg-[#FAF7F2] p-6 sm:p-7">
            <div className="flex items-center gap-2">
              <Info className="h-4 w-4 text-[#C5A047]" />
              <h2 className="font-serif-display text-2xl font-medium text-[#0D1F3C]">
                Usage &amp; Precautions
              </h2>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-[#64748B]">
              {product.usageNote}
            </p>
            <p className="mt-2 text-xs font-medium text-[#9A7A2E]">
              Status: Awaiting approved company instructions.
            </p>
          </section>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section className="mt-16">
            <h2 className="section-heading">Related in {product.category}</h2>
            <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {relatedProducts.map((rel) => (
                <ProductCard key={rel.id} product={rel} />
              ))}
            </div>
          </section>
        )}

        {/* Recently Viewed Products */}
        {recentProducts.length > 0 && (
          <section className="mt-16">
            <h2 className="section-heading">Recently Viewed</h2>
            <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {recentProducts.map((rec) => (
                <ProductCard key={rec.id} product={rec} />
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  )
}
