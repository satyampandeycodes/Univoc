import { Link } from 'react-router-dom'
import { Heart, Eye, ShoppingBag } from 'lucide-react'
import { useStore } from '../../context/StoreContext'
import { formatDemoPrice } from '../../utils/formatters'

export default function ProductCard({ product }) {
  const { addToCart, toggleWishlist, isWishlisted, setQuickViewProduct } = useStore()
  const wishlisted = isWishlisted(product.id)

  return (
    <article className="group flex flex-col justify-between rounded-2xl border border-[#E2E8F0]/90 bg-white p-3.5 transition-all duration-300 hover:border-[#B8D8F3] hover:shadow-[0_12px_32px_rgba(13,31,60,0.06)]">
      <div>
        {/* Product Image Frame */}
        <div
          className="relative aspect-[4/4.3] overflow-hidden rounded-xl"
          style={{ backgroundColor: product.theme.surface }}
        >
          <Link to={`/product/${product.slug}`} className="block h-full w-full">
            <img
              src={product.image}
              alt={product.name}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
            />
          </Link>

          {/* Top-right Quick Actions */}
          <div className="absolute right-2.5 top-2.5 flex flex-col gap-1.5">
            <button
              type="button"
              onClick={() => toggleWishlist(product.id)}
              aria-label={wishlisted ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
              className={`flex h-8 w-8 items-center justify-center rounded-full border transition ${
                wishlisted
                  ? 'border-[#0D1F3C] bg-[#0D1F3C] text-white'
                  : 'border-[#E2E8F0] bg-white/90 text-[#0D1F3C] hover:bg-white'
              }`}
            >
              <Heart className={`h-4 w-4 ${wishlisted ? 'fill-current' : ''}`} />
            </button>

            <button
              type="button"
              onClick={() => setQuickViewProduct(product)}
              aria-label={`Quick view ${product.name}`}
              className="flex h-8 w-8 items-center justify-center rounded-full border border-[#E2E8F0] bg-white/90 text-[#0D1F3C] transition hover:bg-white"
            >
              <Eye className="h-4 w-4" />
            </button>
          </div>

          {product.size && (
            <span className="absolute bottom-2.5 left-2.5 rounded-full border border-[#E2E8F0]/80 bg-white/90 px-2.5 py-0.5 text-[11px] font-medium text-[#172B42] backdrop-blur-xs">
              {product.size}
            </span>
          )}
        </div>

        {/* Product Copy */}
        <div className="mt-4 px-1">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#103B78]">
            {product.category}
          </p>

          <Link to={`/product/${product.slug}`} className="mt-1 block">
            <h3 className="font-serif-display text-xl font-medium leading-snug text-[#0D1F3C] transition-colors group-hover:text-[#103B78]">
              {product.name}
            </h3>
          </Link>

          <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#64748B]">
            {product.ingredients.join(' • ')}
          </p>
        </div>
      </div>

      {/* Price + Add to Cart */}
      <div className="mt-4 flex items-center justify-between border-t border-[#E2E8F0]/70 pt-3.5 px-1">
        <div>
          <span className="text-base font-semibold text-[#0D1F3C]">
            {formatDemoPrice(product.demoPrice)}
          </span>
          <span className="ml-1.5 text-[10px] font-medium uppercase tracking-wider text-[#64748B]">
            Demo
          </span>
        </div>

        <button
          type="button"
          onClick={() => addToCart(product.id, 1, true)}
          className="inline-flex items-center gap-1.5 rounded-full bg-[#0D1F3C] px-3.5 py-2 text-xs font-medium text-white transition hover:bg-[#103B78]"
        >
          <ShoppingBag className="h-3.5 w-3.5" />
          <span>Add</span>
        </button>
      </div>
    </article>
  )
}
