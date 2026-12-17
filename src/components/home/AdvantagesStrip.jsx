import {
  Droplets,
  Leaf,
  HeartPulse,
  FlaskConical,
  ClipboardCheck,
  ShoppingBag,
  BookmarkCheck,
  Headphones,
} from 'lucide-react'

const MARQUEE_ITEMS = [
  { icon: Droplets, label: 'Face Care Collection' },
  { icon: Leaf, label: 'Body Care Essentials' },
  { icon: HeartPulse, label: 'Herbal Wellness Range' },
  { icon: FlaskConical, label: 'Rice Water & Niacinamide' },
  { icon: ClipboardCheck, label: 'Kojic Acid & Botanical Care' },
  { icon: ShoppingBag, label: 'Convenient Shopping' },
  { icon: BookmarkCheck, label: 'Saved Wishlist & Quick View' },
  { icon: Headphones, label: 'Customer Assistance' },
]

function MarqueeGroup({ hidden = false }) {
  return (
    <div className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {MARQUEE_ITEMS.map((item, idx) => {
        const Icon = item.icon
        return (
          <div
            key={`${item.label}-${idx}`}
            className="flex shrink-0 items-center gap-3 px-6 sm:px-8 py-4 border-r border-[#E2E8F0]/80"
          >
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#DCEEFF] bg-[#FAF7F2] text-[#103B78]">
              <Icon className="h-4 w-4 stroke-[1.65]" />
            </span>
            <span className="whitespace-nowrap text-xs sm:text-[13px] font-semibold uppercase tracking-[0.12em] text-[#0D1F3C]">
              {item.label}
            </span>
          </div>
        )
      })}
    </div>
  )
}

export default function AdvantagesStrip() {
  return (
    <section
      aria-label="Product and service highlights"
      className="marquee-container relative overflow-hidden border-b border-[#E2E8F0] bg-white select-none"
    >
      {/* Subtle edge fade masks */}
      <div
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 sm:w-16 bg-gradient-to-r from-white to-transparent"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 sm:w-16 bg-gradient-to-l from-white to-transparent"
        aria-hidden="true"
      />

      <div className="marquee-track-ltr">
        <MarqueeGroup />
        <MarqueeGroup hidden />
      </div>
    </section>
  )
}
