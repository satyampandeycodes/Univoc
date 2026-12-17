import { Link, useLocation } from 'react-router-dom'
import { CheckCircle2, ArrowRight } from 'lucide-react'
import { useStore } from '../context/StoreContext'
import { getProductById } from '../data/products'
import { formatDemoPrice } from '../utils/formatters'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

export default function OrderConfirmation() {
  useDocumentTitle('Demo Order Confirmed | Univoc Pharma')
  const { state } = useLocation()
  const { demoOrders } = useStore()
  const order = state?.order || demoOrders[0]

  return (
    <main className="min-h-screen bg-[#FAF7F2] py-16 px-5">
      <div className="mx-auto max-w-2xl rounded-2xl border border-[#E2E8F0] bg-white p-8 sm:p-10">
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#DCEEFF] text-[#103B78]">
          <CheckCircle2 className="h-7 w-7" />
        </div>

        <p className="mt-5 text-xs font-semibold uppercase tracking-[0.18em] text-[#C5A047]">
          Frontend Prototype Confirmation
        </p>
        <h1 className="section-heading mt-1">Demo Order Recorded</h1>
        <p className="mt-2 text-sm text-[#64748B]">
          This demonstration confirmation has been saved locally in your browser. No real order or payment was processed.
        </p>

        {order && (
          <div className="mt-7 rounded-xl border border-[#E2E8F0] bg-[#FAF7F2]/60 p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E2E8F0] pb-3">
              <div>
                <p className="text-xs text-[#64748B]">Demo Reference ID</p>
                <p className="font-semibold text-[#0D1F3C]">{order.id}</p>
              </div>
              <span className="rounded-full bg-[#DCEEFF] px-3 py-1 text-xs font-semibold text-[#103B78]">
                {order.status}
              </span>
            </div>

            <div className="space-y-2 text-sm">
              {order.items.map((item) => {
                const prod = getProductById(item.id)
                return (
                  <div key={item.id} className="flex justify-between">
                    <span className="text-[#172B42]">
                      {prod?.name || item.id} × {item.quantity}
                    </span>
                    <span className="font-medium text-[#0D1F3C]">
                      {formatDemoPrice(item.demoPrice * item.quantity)}
                    </span>
                  </div>
                )
              })}
            </div>

            <div className="flex justify-between border-t border-[#E2E8F0] pt-3 text-sm font-semibold text-[#0D1F3C]">
              <span>Demo Subtotal</span>
              <span>{formatDemoPrice(order.subtotal)}</span>
            </div>
          </div>
        )}

        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            to="/account?tab=orders"
            className="inline-flex items-center gap-2 rounded-full bg-[#0D1F3C] px-6 py-3 text-sm font-medium text-white transition hover:bg-[#103B78]"
          >
            <span>View in Account Preview</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            to="/shop"
            className="inline-flex items-center rounded-full border border-[#E2E8F0] px-6 py-3 text-sm font-medium text-[#0D1F3C] hover:bg-[#FAF7F2]"
          >
            Continue Browsing
          </Link>
        </div>
      </div>
    </main>
  )
}
