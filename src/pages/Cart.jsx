import { Link, useNavigate } from 'react-router-dom'
import { Minus, Plus, Trash2, ShoppingBag, ArrowRight } from 'lucide-react'
import { useStore } from '../context/StoreContext'
import { formatDemoPrice } from '../utils/formatters'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

export default function Cart() {
  useDocumentTitle('Shopping Bag | Univoc Pharma', 'Review your demo shopping bag.')
  const { cartItemsDetailed, cartSubtotal, updateCartQuantity, removeFromCart } = useStore()
  const navigate = useNavigate()

  return (
    <main className="min-h-screen bg-[#FAF7F2] py-12 sm:py-16">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <h1 className="section-heading">Shopping Bag</h1>
        <p className="mt-1 text-sm text-[#64748B]">
          Frontend prototype bag persisted locally in your browser.
        </p>

        {cartItemsDetailed.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-[#E2E8F0] bg-white p-12 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#DCEEFF] text-[#103B78]">
              <ShoppingBag className="h-7 w-7" />
            </div>
            <h2 className="mt-4 font-serif-display text-3xl font-medium text-[#0D1F3C]">
              Your shopping bag is currently empty
            </h2>
            <p className="mt-2 text-sm text-[#64748B]">
              Browse the Univoc Pharma collection to add items to your demo order.
            </p>
            <Link
              to="/shop"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#0D1F3C] px-7 py-3 text-sm font-medium text-white transition hover:bg-[#103B78]"
            >
              <span>Explore Catalogue</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8 space-y-4">
              {cartItemsDetailed.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-col gap-4 rounded-2xl border border-[#E2E8F0] bg-white p-4 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="flex items-center gap-4">
                    <Link
                      to={`/product/${item.slug}`}
                      className="h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-[#FAF7F2]"
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-full w-full object-cover"
                      />
                    </Link>
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-[#103B78]">
                        {item.category}
                      </p>
                      <Link
                        to={`/product/${item.slug}`}
                        className="font-serif-display text-xl font-medium text-[#0D1F3C] hover:text-[#103B78]"
                      >
                        {item.name}
                      </Link>
                      <p className="text-xs text-[#64748B]">
                        {item.size} • {formatDemoPrice(item.demoPrice)} each (Demo)
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-3 sm:gap-6 sm:justify-end">
                    <div className="inline-flex items-center rounded-full border border-[#E2E8F0] bg-[#FAF7F2] px-2 py-1">
                      <button
                        type="button"
                        onClick={() => updateCartQuantity(item.id, item.quantity - 1)}
                        className="p-1 text-[#0D1F3C]"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="w-8 text-center text-sm font-semibold text-[#0D1F3C]">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateCartQuantity(item.id, item.quantity + 1)}
                        className="p-1 text-[#0D1F3C]"
                        aria-label="Increase quantity"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    <p className="min-w-[64px] sm:min-w-[80px] text-right font-semibold text-[#0D1F3C]">
                      {formatDemoPrice(item.demoPrice * item.quantity)}
                    </p>

                    <button
                      type="button"
                      onClick={() => removeFromCart(item.id)}
                      className="text-[#64748B] hover:text-red-600 p-1"
                      aria-label={`Remove ${item.name}`}
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <aside className="lg:col-span-4">
              <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 space-y-4">
                <h2 className="font-serif-display text-2xl font-medium text-[#0D1F3C]">
                  Demo Summary
                </h2>
                <div className="flex justify-between text-sm text-[#64748B]">
                  <span>Indicative Subtotal</span>
                  <span className="font-semibold text-[#0D1F3C]">
                    {formatDemoPrice(cartSubtotal)}
                  </span>
                </div>
                <p className="rounded-xl bg-[#FAF7F2] p-3 text-xs text-[#64748B]">
                  Prices are indicative demonstration figures. No real payment is collected in this prototype.
                </p>
                <button
                  type="button"
                  onClick={() => navigate('/checkout')}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-[#0D1F3C] py-3 text-sm font-medium text-white transition hover:bg-[#103B78]"
                >
                  <span>Proceed to Demo Checkout</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
                <Link
                  to="/shop"
                  className="block text-center text-xs font-medium text-[#103B78] hover:underline"
                >
                  Continue Shopping
                </Link>
              </div>
            </aside>
          </div>
        )}
      </div>
    </main>
  )
}
