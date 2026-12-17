import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ShieldAlert, ArrowRight, CreditCard, Wallet, Truck } from 'lucide-react'
import { useStore } from '../context/StoreContext'
import { formatDemoPrice } from '../utils/formatters'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

const SAMPLE_METHODS = [
  {
    id: 'demo-card',
    label: 'Sample Card Selection (No Real Charge)',
    description: 'Demonstration UI only — do not enter real card numbers.',
    icon: CreditCard,
  },
  {
    id: 'demo-upi',
    label: 'Sample Digital Transfer (Demo)',
    description: 'Simulated selection for prototype checkout walkthrough.',
    icon: Wallet,
  },
  {
    id: 'demo-cod',
    label: 'Sample Pay on Delivery (Demo)',
    description: 'Prototype placeholder option.',
    icon: Truck,
  },
]

export default function Checkout() {
  useDocumentTitle('Demo Checkout | Univoc Pharma', 'Demonstration checkout workflow.')
  const { cartItemsDetailed, cartSubtotal, placeDemoOrder, demoUser } = useStore()
  const navigate = useNavigate()

  const [form, setForm] = useState({
    fullName: demoUser?.savedAddress?.fullName || 'Aarav Mehta (Sample)',
    email: demoUser?.email || 'demo.customer@example.com',
    phone: demoUser?.savedAddress?.phone || '+91 90000 00000',
    address: demoUser?.savedAddress?.address || 'Sample Residency 24, Demo Avenue',
    city: demoUser?.savedAddress?.city || 'Demo City',
    state: demoUser?.savedAddress?.state || 'Demo State',
    pincode: demoUser?.savedAddress?.pincode || '400001',
  })
  const [paymentMethod, setPaymentMethod] = useState('demo-card')
  const [errors, setErrors] = useState({})

  if (cartItemsDetailed.length === 0) {
    return (
      <main className="min-h-screen bg-[#FAF7F2] py-16 px-5">
        <div className="mx-auto max-w-xl rounded-2xl border border-[#E2E8F0] bg-white p-10 text-center">
          <h1 className="section-heading">Demo Checkout</h1>
          <p className="mt-3 text-sm text-[#64748B]">
            Your bag is empty. Add at least one product before starting the demo checkout.
          </p>
          <Link
            to="/shop"
            className="mt-6 inline-block rounded-full bg-[#0D1F3C] px-7 py-3 text-sm font-medium text-white"
          >
            Browse Products
          </Link>
        </div>
      </main>
    )
  }

  const validate = () => {
    const next = {}
    if (!form.fullName.trim()) next.fullName = 'Please enter a sample name.'
    if (!form.email.trim() || !form.email.includes('@')) next.email = 'Enter a valid email format.'
    if (!form.address.trim()) next.address = 'Please enter a sample street address.'
    if (!form.city.trim()) next.city = 'City is required.'
    if (!form.pincode.trim()) next.pincode = 'Postal code is required.'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!validate()) return
    const selectedLabel =
      SAMPLE_METHODS.find((m) => m.id === paymentMethod)?.label || 'Sample Payment'
    const order = placeDemoOrder({ customer: form, paymentMethod: selectedLabel })
    navigate('/order-confirmation', { state: { order } })
  }

  const inputClass =
    'mt-1 w-full rounded-xl border border-[#E2E8F0] bg-[#FAF7F2]/50 px-3.5 py-2.5 text-sm text-[#172B42] focus:border-[#103B78] focus:bg-white focus:outline-none'

  return (
    <main className="min-h-screen bg-[#FAF7F2] py-12 sm:py-16">
      <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
        {/* Prominent Demo Banner */}
        <div className="mb-8 flex items-start gap-3 rounded-2xl border border-[#C5A047]/50 bg-[#FDF9EE] p-4 text-sm text-[#172B42]">
          <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-[#C5A047]" />
          <div>
            <p className="font-semibold text-[#0D1F3C]">
              Frontend Demonstration Checkout Only
            </p>
            <p className="text-xs text-[#64748B]">
              Pre-filled with fictional sample details. This prototype does not collect real payment credentials, process transactions, or transmit orders to a server.
            </p>
          </div>
        </div>

        <h1 className="section-heading">Demo Checkout</h1>

        <form onSubmit={handleSubmit} noValidate className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7 space-y-6">
            {/* Customer Information */}
            <section className="rounded-2xl border border-[#E2E8F0] bg-white p-6">
              <h2 className="font-serif-display text-2xl font-medium text-[#0D1F3C]">
                1. Customer Information (Sample)
              </h2>
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label htmlFor="fullName" className="text-xs font-semibold text-[#0D1F3C]">
                    Full Name
                  </label>
                  <input
                    id="fullName"
                    type="text"
                    value={form.fullName}
                    onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                    className={inputClass}
                  />
                  {errors.fullName && <p className="mt-1 text-xs text-red-600">{errors.fullName}</p>}
                </div>

                <div>
                  <label htmlFor="email" className="text-xs font-semibold text-[#0D1F3C]">
                    Email Address
                  </label>
                  <input
                    id="email"
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className={inputClass}
                  />
                  {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email}</p>}
                </div>

                <div>
                  <label htmlFor="phone" className="text-xs font-semibold text-[#0D1F3C]">
                    Phone (Sample)
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className={inputClass}
                  />
                </div>
              </div>
            </section>

            {/* Delivery Address */}
            <section className="rounded-2xl border border-[#E2E8F0] bg-white p-6">
              <h2 className="font-serif-display text-2xl font-medium text-[#0D1F3C]">
                2. Sample Delivery Address
              </h2>
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label htmlFor="address" className="text-xs font-semibold text-[#0D1F3C]">
                    Street Address
                  </label>
                  <input
                    id="address"
                    type="text"
                    value={form.address}
                    onChange={(e) => setForm({ ...form, address: e.target.value })}
                    className={inputClass}
                  />
                  {errors.address && <p className="mt-1 text-xs text-red-600">{errors.address}</p>}
                </div>

                <div>
                  <label htmlFor="city" className="text-xs font-semibold text-[#0D1F3C]">
                    City
                  </label>
                  <input
                    id="city"
                    type="text"
                    value={form.city}
                    onChange={(e) => setForm({ ...form, city: e.target.value })}
                    className={inputClass}
                  />
                  {errors.city && <p className="mt-1 text-xs text-red-600">{errors.city}</p>}
                </div>

                <div>
                  <label htmlFor="state" className="text-xs font-semibold text-[#0D1F3C]">
                    State / Region
                  </label>
                  <input
                    id="state"
                    type="text"
                    value={form.state}
                    onChange={(e) => setForm({ ...form, state: e.target.value })}
                    className={inputClass}
                  />
                </div>

                <div>
                  <label htmlFor="pincode" className="text-xs font-semibold text-[#0D1F3C]">
                    Postal Code
                  </label>
                  <input
                    id="pincode"
                    type="text"
                    value={form.pincode}
                    onChange={(e) => setForm({ ...form, pincode: e.target.value })}
                    className={inputClass}
                  />
                  {errors.pincode && <p className="mt-1 text-xs text-red-600">{errors.pincode}</p>}
                </div>
              </div>
            </section>

            {/* Sample Payment Selection */}
            <section className="rounded-2xl border border-[#E2E8F0] bg-white p-6">
              <h2 className="font-serif-display text-2xl font-medium text-[#0D1F3C]">
                3. Sample Payment Method Selection
              </h2>
              <p className="mt-1 text-xs text-[#64748B]">
                Select a demonstration payment option below. No sensitive financial fields are collected.
              </p>

              <div className="mt-4 space-y-3">
                {SAMPLE_METHODS.map((method) => {
                  const Icon = method.icon
                  const selected = paymentMethod === method.id
                  return (
                    <label
                      key={method.id}
                      className={`flex cursor-pointer items-start gap-3.5 rounded-xl border p-4 transition ${
                        selected
                          ? 'border-[#0D1F3C] bg-[#F4F9FF]'
                          : 'border-[#E2E8F0] hover:bg-[#FAF7F2]'
                      }`}
                    >
                      <input
                        type="radio"
                        name="paymentMethod"
                        value={method.id}
                        checked={selected}
                        onChange={() => setPaymentMethod(method.id)}
                        className="mt-1 accent-[#0D1F3C]"
                      />
                      <Icon className="mt-0.5 h-5 w-5 text-[#103B78]" />
                      <div>
                        <p className="text-sm font-semibold text-[#0D1F3C]">{method.label}</p>
                        <p className="text-xs text-[#64748B]">{method.description}</p>
                      </div>
                    </label>
                  )
                })}
              </div>
            </section>
          </div>

          {/* Order Summary */}
          <aside className="lg:col-span-5">
            <div className="sticky top-24 rounded-2xl border border-[#E2E8F0] bg-white p-6 space-y-5">
              <h2 className="font-serif-display text-2xl font-medium text-[#0D1F3C]">
                Demo Order Summary
              </h2>

              <ul className="divide-y divide-[#E2E8F0]">
                {cartItemsDetailed.map((item) => (
                  <li key={item.id} className="flex items-center justify-between gap-3 py-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-12 w-12 shrink-0 rounded-lg object-cover bg-[#FAF7F2]"
                      />
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium text-[#0D1F3C]">
                          {item.name}
                        </p>
                        <p className="text-xs text-[#64748B]">Qty: {item.quantity}</p>
                      </div>
                    </div>
                    <span className="text-sm font-semibold text-[#0D1F3C]">
                      {formatDemoPrice(item.demoPrice * item.quantity)}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="border-t border-[#E2E8F0] pt-4 space-y-2 text-sm">
                <div className="flex justify-between text-[#64748B]">
                  <span>Indicative Subtotal</span>
                  <span className="font-medium text-[#0D1F3C]">
                    {formatDemoPrice(cartSubtotal)}
                  </span>
                </div>
                <div className="flex justify-between text-[#64748B]">
                  <span>Shipping Estimate</span>
                  <span>Pending company policy</span>
                </div>
                <div className="flex justify-between border-t border-[#E2E8F0] pt-3 text-base font-semibold text-[#0D1F3C]">
                  <span>Demo Total</span>
                  <span>{formatDemoPrice(cartSubtotal)}</span>
                </div>
              </div>

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[#0D1F3C] py-3.5 text-sm font-medium text-white transition hover:bg-[#103B78]"
              >
                <span>Place Demo Order</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </aside>
        </form>
      </div>
    </main>
  )
}
