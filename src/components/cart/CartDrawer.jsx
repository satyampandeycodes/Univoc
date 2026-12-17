import { useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { X, Minus, Plus, Trash2, ShoppingBag, ArrowRight } from 'lucide-react'
import { useStore } from '../../context/StoreContext'
import { formatDemoPrice } from '../../utils/formatters'

export default function CartDrawer() {
  const {
    isCartOpen,
    setIsCartOpen,
    cartItemsDetailed,
    cartSubtotal,
    updateCartQuantity,
    removeFromCart,
  } = useStore()
  const navigate = useNavigate()

  useEffect(() => {
    if (!isCartOpen) return
    const onKey = (e) => {
      if (e.key === 'Escape') setIsCartOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [isCartOpen, setIsCartOpen])

  return (
    <div
      className={`fixed inset-0 z-[60] transition-opacity duration-300 ${
        isCartOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
      }`}
      aria-hidden={!isCartOpen}
    >
      <div
        className="absolute inset-0 bg-[#0D1F3C]/40 backdrop-blur-xs"
        onClick={() => setIsCartOpen(false)}
      />

      <aside
        className={`absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-white shadow-2xl transition-transform duration-300 ease-out ${
          isCartOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
        aria-label="Shopping Bag"
        role="dialog"
        aria-modal="true"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#E2E8F0] px-6 py-4">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-[#0D1F3C]" />
            <h2 className="font-serif-display text-2xl font-medium text-[#0D1F3C]">
              Your Bag
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setIsCartOpen(false)}
            className="flex h-8 w-8 items-center justify-center rounded-full text-[#64748B] hover:bg-[#FAF7F2] hover:text-[#0D1F3C]"
            aria-label="Close bag drawer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {cartItemsDetailed.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center py-12">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#DCEEFF]/60 text-[#103B78]">
                <ShoppingBag className="h-7 w-7" />
              </div>
              <h3 className="mt-4 font-serif-display text-2xl font-medium text-[#0D1F3C]">
                Your bag is empty
              </h3>
              <p className="mt-1.5 max-w-xs text-sm text-[#64748B]">
                Explore Univoc Pharma skincare, body care, and wellness essentials to add items to your demo bag.
              </p>
              <button
                type="button"
                onClick={() => {
                  setIsCartOpen(false)
                  navigate('/shop')
                }}
                className="mt-6 rounded-full bg-[#0D1F3C] px-6 py-2.5 text-sm font-medium text-white transition hover:bg-[#103B78]"
              >
                Explore Products
              </button>
            </div>
          ) : (
            <ul className="space-y-4">
              {cartItemsDetailed.map((item) => (
                <li
                  key={item.id}
                  className="flex gap-4 rounded-xl border border-[#E2E8F0] bg-[#FAF7F2]/50 p-3"
                >
                  <Link
                    to={`/product/${item.slug}`}
                    onClick={() => setIsCartOpen(false)}
                    className="h-20 w-20 shrink-0 overflow-hidden rounded-lg bg-white"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-full w-full object-cover"
                    />
                  </Link>

                  <div className="flex flex-1 flex-col justify-between min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <Link
                          to={`/product/${item.slug}`}
                          onClick={() => setIsCartOpen(false)}
                          className="text-sm font-semibold text-[#0D1F3C] hover:text-[#103B78] line-clamp-1"
                        >
                          {item.name}
                        </Link>
                        <p className="text-xs text-[#64748B]">
                          {item.size} • {formatDemoPrice(item.demoPrice)} (Demo)
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.id)}
                        className="text-[#64748B] hover:text-red-600 p-1"
                        aria-label={`Remove ${item.name}`}
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="mt-2 flex items-center justify-between">
                      <div className="inline-flex items-center rounded-full border border-[#E2E8F0] bg-white px-1.5 py-0.5">
                        <button
                          type="button"
                          onClick={() => updateCartQuantity(item.id, item.quantity - 1)}
                          className="p-1 text-[#0D1F3C]"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="w-7 text-center text-xs font-semibold text-[#0D1F3C]">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateCartQuantity(item.id, item.quantity + 1)}
                          className="p-1 text-[#0D1F3C]"
                          aria-label="Increase quantity"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>

                      <p className="text-sm font-semibold text-[#0D1F3C]">
                        {formatDemoPrice(item.demoPrice * item.quantity)}
                      </p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer */}
        {cartItemsDetailed.length > 0 && (
          <div className="border-t border-[#E2E8F0] bg-[#FAF7F2] px-6 py-5 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-[#64748B]">Demo Subtotal</span>
              <span className="text-lg font-semibold text-[#0D1F3C]">
                {formatDemoPrice(cartSubtotal)}
              </span>
            </div>
            <p className="text-[11px] text-[#64748B]">
              Indicative demo pricing for prototype presentation. Final pricing confirmed upon launch.
            </p>
            <div className="grid grid-cols-1 gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => {
                  setIsCartOpen(false)
                  navigate('/checkout')
                }}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[#0D1F3C] px-5 py-3 text-sm font-medium text-white transition hover:bg-[#103B78]"
              >
                <span>Proceed to Demo Checkout</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <div className="flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setIsCartOpen(false)}
                  className="flex-1 rounded-full border border-[#E2E8F0] bg-white px-4 py-2 text-xs font-medium text-[#0D1F3C] hover:bg-[#DCEEFF]/40"
                >
                  Continue Shopping
                </button>
                <Link
                  to="/cart"
                  onClick={() => setIsCartOpen(false)}
                  className="flex-1 rounded-full border border-[#E2E8F0] bg-white px-4 py-2 text-center text-xs font-medium text-[#103B78] hover:bg-[#DCEEFF]/40"
                >
                  View Full Bag
                </Link>
              </div>
            </div>
          </div>
        )}
      </aside>
    </div>
  )
}
