import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { User, Package, Heart, MapPin, Settings, LogOut } from 'lucide-react'
import { useStore } from '../context/StoreContext'
import { getProductById } from '../data/products'
import { formatDemoPrice } from '../utils/formatters'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

const TABS = [
  { id: 'profile', label: 'Profile', icon: User },
  { id: 'orders', label: 'Demo Orders', icon: Package },
  { id: 'wishlist', label: 'Wishlist', icon: Heart },
  { id: 'address', label: 'Address Preview', icon: MapPin },
  { id: 'settings', label: 'Account Settings', icon: Settings },
]

export default function Account() {
  useDocumentTitle('Account Preview | Univoc Pharma')
  const [searchParams, setSearchParams] = useSearchParams()
  const initialTab = searchParams.get('tab') || 'profile'
  const [activeTab, setActiveTab] = useState(initialTab)

  const { demoUser, loginDemoUser, logoutDemoUser, demoOrders, wishlist } = useStore()

  useEffect(() => {
    const t = searchParams.get('tab')
    if (t) setActiveTab(t)
  }, [searchParams])

  const profile = demoUser || {
    name: 'Aarav Mehta (Sample Preview)',
    email: 'demo.customer@example.com',
    mode: 'Guest Prototype Preview',
    savedAddress: {
      fullName: 'Aarav Mehta (Sample)',
      address: 'Sample Residency 24, Demo Avenue',
      city: 'Demo City',
      state: 'Demo State',
      pincode: '400001',
      phone: '+91 90000 00000',
    },
  }

  const savedWishlist = wishlist.map((id) => getProductById(id)).filter(Boolean)

  return (
    <main className="min-h-screen bg-[#FAF7F2] py-12 sm:py-16">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C5A047]">
              Customer Account Preview
            </p>
            <h1 className="section-heading mt-1">{profile.name}</h1>
            <p className="mt-1 text-xs text-[#64748B]">
              {profile.email} • Mock data preview only
            </p>
          </div>

          {demoUser ? (
            <button
              type="button"
              onClick={logoutDemoUser}
              className="inline-flex items-center gap-2 self-start rounded-full border border-[#E2E8F0] bg-white px-5 py-2 text-xs font-semibold text-[#0D1F3C] hover:bg-[#DCEEFF]/40"
            >
              <LogOut className="h-3.5 w-3.5" />
              Sign Out Demo
            </button>
          ) : (
            <button
              type="button"
              onClick={() =>
                loginDemoUser({ name: 'Aarav Mehta (Demo)', email: 'demo.customer@example.com' })
              }
              className="self-start rounded-full bg-[#0D1F3C] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#103B78]"
            >
              Activate Demo Customer Session
            </button>
          )}
        </div>

        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Sidebar Tabs */}
          <aside className="lg:col-span-3">
            <nav className="rounded-2xl border border-[#E2E8F0] bg-white p-2 space-y-1">
              {TABS.map((tab) => {
                const Icon = tab.icon
                const active = activeTab === tab.id
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => {
                      setActiveTab(tab.id)
                      setSearchParams({ tab: tab.id }, { replace: true })
                    }}
                    className={`flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition ${
                      active
                        ? 'bg-[#0D1F3C] text-white'
                        : 'text-[#172B42] hover:bg-[#FAF7F2]'
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    <span>{tab.label}</span>
                  </button>
                )
              })}
            </nav>
          </aside>

          {/* Tab Panel */}
          <section className="lg:col-span-9 rounded-2xl border border-[#E2E8F0] bg-white p-6 sm:p-8">
            {activeTab === 'profile' && (
              <div className="space-y-4">
                <h2 className="font-serif-display text-2xl font-medium text-[#0D1F3C]">
                  Profile Preview
                </h2>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="rounded-xl bg-[#FAF7F2] p-4">
                    <p className="text-xs text-[#64748B]">Customer Name</p>
                    <p className="mt-1 text-sm font-semibold text-[#0D1F3C]">{profile.name}</p>
                  </div>
                  <div className="rounded-xl bg-[#FAF7F2] p-4">
                    <p className="text-xs text-[#64748B]">Email Address</p>
                    <p className="mt-1 text-sm font-semibold text-[#0D1F3C]">{profile.email}</p>
                  </div>
                  <div className="rounded-xl bg-[#FAF7F2] p-4">
                    <p className="text-xs text-[#64748B]">Session Mode</p>
                    <p className="mt-1 text-sm font-semibold text-[#103B78]">{profile.mode}</p>
                  </div>
                  <div className="rounded-xl bg-[#FAF7F2] p-4">
                    <p className="text-xs text-[#64748B]">Saved Wishlist Items</p>
                    <p className="mt-1 text-sm font-semibold text-[#0D1F3C]">{wishlist.length}</p>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'orders' && (
              <div className="space-y-5">
                <div className="flex items-center justify-between">
                  <h2 className="font-serif-display text-2xl font-medium text-[#0D1F3C]">
                    Demo Orders &amp; Tracking Preview
                  </h2>
                  <span className="text-xs text-[#64748B]">Stored locally</span>
                </div>

                <div className="space-y-4">
                  {demoOrders.map((order) => (
                    <div
                      key={order.id}
                      className="rounded-xl border border-[#E2E8F0] bg-[#FAF7F2]/60 p-5 space-y-3"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E2E8F0] pb-3">
                        <div>
                          <p className="text-sm font-bold text-[#0D1F3C]">{order.id}</p>
                          <p className="text-xs text-[#64748B]">{order.date}</p>
                        </div>
                        <span className="rounded-full bg-[#DCEEFF] px-3 py-1 text-xs font-semibold text-[#103B78]">
                          {order.status}
                        </span>
                      </div>

                      <div className="space-y-1.5 text-sm">
                        {order.items.map((item) => {
                          const p = getProductById(item.id)
                          return (
                            <div key={item.id} className="flex justify-between">
                              <span>
                                {p?.name || item.id} × {item.quantity}
                              </span>
                              <span className="font-medium text-[#0D1F3C]">
                                {formatDemoPrice(item.demoPrice * item.quantity)}
                              </span>
                            </div>
                          )
                        })}
                      </div>

                      <div className="flex justify-between border-t border-[#E2E8F0] pt-2.5 text-sm font-semibold text-[#0D1F3C]">
                        <span>Demo Subtotal</span>
                        <span>{formatDemoPrice(order.subtotal)}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'wishlist' && (
              <div className="space-y-4">
                <h2 className="font-serif-display text-2xl font-medium text-[#0D1F3C]">
                  Saved Wishlist ({savedWishlist.length})
                </h2>
                {savedWishlist.length === 0 ? (
                  <p className="text-sm text-[#64748B]">
                    No items saved yet. Visit the{' '}
                    <Link to="/shop" className="text-[#103B78] underline">
                      catalogue
                    </Link>{' '}
                    to save products.
                  </p>
                ) : (
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {savedWishlist.map((p) => (
                      <Link
                        key={p.id}
                        to={`/product/${p.slug}`}
                        className="flex items-center gap-3 rounded-xl border border-[#E2E8F0] p-3 hover:border-[#103B78]"
                      >
                        <img
                          src={p.image}
                          alt={p.name}
                          className="h-14 w-14 rounded-lg object-cover"
                        />
                        <div>
                          <p className="text-sm font-semibold text-[#0D1F3C]">{p.name}</p>
                          <p className="text-xs text-[#64748B]">{formatDemoPrice(p.demoPrice)} (Demo)</p>
                        </div>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            )}

            {activeTab === 'address' && (
              <div className="space-y-4">
                <h2 className="font-serif-display text-2xl font-medium text-[#0D1F3C]">
                  Sample Address Preview
                </h2>
                <div className="max-w-md rounded-xl border border-[#E2E8F0] bg-[#FAF7F2] p-5 text-sm space-y-1">
                  <p className="font-semibold text-[#0D1F3C]">{profile.savedAddress.fullName}</p>
                  <p className="text-[#64748B]">{profile.savedAddress.address}</p>
                  <p className="text-[#64748B]">
                    {profile.savedAddress.city}, {profile.savedAddress.state} — {profile.savedAddress.pincode}
                  </p>
                  <p className="text-[#64748B]">{profile.savedAddress.phone}</p>
                </div>
              </div>
            )}

            {activeTab === 'settings' && (
              <div className="space-y-4">
                <h2 className="font-serif-display text-2xl font-medium text-[#0D1F3C]">
                  Prototype Account Settings
                </h2>
                <p className="text-sm text-[#64748B]">
                  In this frontend prototype, shopping bag, wishlist, and sample order history are persisted locally in your browser using LocalStorage.
                </p>
                <div className="rounded-xl border border-[#E2E8F0] bg-[#FAF7F2] p-4 text-xs text-[#64748B]">
                  No passwords or payment credentials are stored or transmitted.
                </div>
              </div>
            )}
          </section>
        </div>
      </div>
    </main>
  )
}
