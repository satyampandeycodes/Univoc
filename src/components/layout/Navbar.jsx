import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import {
  Search,
  Heart,
  ShoppingBag,
  User,
  ChevronDown,
  Menu,
  X,
  ArrowRight,
} from 'lucide-react'
import logoImg from '../../assets/logo/univoc-logo-transparent.png'
import { useStore } from '../../context/StoreContext'
import { CATEGORIES } from '../../data/categories'
import { PRODUCTS } from '../../data/products'
import { formatDemoPrice } from '../../utils/formatters'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'

const SEARCH_PHRASES = [
  'Search For Face Wash',
  'Search For Serum',
  'Search For Moisturizer',
  'Search For Kojic Soap',
  'Search For Body Lotion',
  'Search For Heartcare Syrup',
]

function useTypewriterPlaceholder(phrases, paused, reducedMotion) {
  const [phraseIdx, setPhraseIdx] = useState(0)
  const [charIdx, setCharIdx] = useState(phrases[0].length)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    if (reducedMotion || paused) return

    const current = phrases[phraseIdx]
    let delay = deleting ? 42 : 68

    if (!deleting && charIdx === current.length) {
      delay = 1100
    } else if (deleting && charIdx === 0) {
      delay = 380
    }

    const timer = setTimeout(() => {
      if (!deleting && charIdx < current.length) {
        setCharIdx((c) => c + 1)
      } else if (!deleting && charIdx === current.length) {
        setDeleting(true)
      } else if (deleting && charIdx > 0) {
        setCharIdx((c) => c - 1)
      } else {
        setDeleting(false)
        setPhraseIdx((i) => (i + 1) % phrases.length)
      }
    }, delay)

    return () => clearTimeout(timer)
  }, [phrases, phraseIdx, charIdx, deleting, paused, reducedMotion])

  if (reducedMotion) return 'Search products...'
  return phrases[phraseIdx].slice(0, charIdx)
}

export default function Navbar({ introDone = true }) {
  const { cartCount, wishlist, setIsCartOpen, demoUser } = useStore()
  const [scrolled, setScrolled] = useState(false)
  const [catOpen, setCatOpen] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)

  const [inlineQuery, setInlineQuery] = useState('')
  const [inlineFocused, setInlineFocused] = useState(false)

  const catDropdownRef = useRef(null)
  const inlineSearchRef = useRef(null)
  const location = useLocation()
  const navigate = useNavigate()
  const reducedMotion = usePrefersReducedMotion()

  const animatedPlaceholder = useTypewriterPlaceholder(
    SEARCH_PHRASES,
    inlineFocused || inlineQuery.length > 0,
    reducedMotion
  )

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 18)
    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Close menus on route change
  useEffect(() => {
    setCatOpen(false)
    setMobileOpen(false)
    setSearchOpen(false)
    setInlineFocused(false)
  }, [location.pathname, location.search])

  // Close dropdowns on outside click or Escape
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setCatOpen(false)
        setMobileOpen(false)
        setSearchOpen(false)
        setInlineFocused(false)
      }
    }
    const onClickOutside = (e) => {
      if (catDropdownRef.current && !catDropdownRef.current.contains(e.target)) {
        setCatOpen(false)
      }
      if (inlineSearchRef.current && !inlineSearchRef.current.contains(e.target)) {
        setInlineFocused(false)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    document.addEventListener('mousedown', onClickOutside)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('mousedown', onClickOutside)
    }
  }, [])

  const trimmedInline = inlineQuery.trim().toLowerCase()
  const inlineMatches = trimmedInline
    ? PRODUCTS.filter(
        (p) =>
          p.name.toLowerCase().includes(trimmedInline) ||
          p.category.toLowerCase().includes(trimmedInline) ||
          p.ingredients.some((i) => i.toLowerCase().includes(trimmedInline))
      )
    : PRODUCTS.slice(0, 4)

  const handleInlineSubmit = (e) => {
    e.preventDefault()
    const q = inlineQuery.trim()
    setInlineFocused(false)
    navigate(q ? `/shop?search=${encodeURIComponent(q)}` : '/shop')
  }

  const navLinkClass = ({ isActive }) =>
    `nav-link-underline whitespace-nowrap text-[12px] xl:text-[13px] font-medium uppercase tracking-[0.08em] transition-colors ${
      isActive ? 'active text-[#0D1F3C]' : 'text-[#172B42]/80 hover:text-[#0D1F3C]'
    }`

  return (
    <>
      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'border-b border-[#E2E8F0] bg-white/95 backdrop-blur-md shadow-[0_2px_16px_rgba(13,31,60,0.04)]'
            : 'border-b border-transparent bg-white/80 backdrop-blur-sm'
        } ${introDone ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-2'}`}
      >
        <div className="mx-auto flex h-16 md:h-[72px] max-w-[1440px] items-center justify-between gap-2 sm:gap-4 px-3 sm:px-6 lg:px-8 xl:px-10">
          {/* Left: Original Logo + Mobile Menu Trigger */}
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-3">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="inline-flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-full text-[#0D1F3C] hover:bg-[#DCEEFF]/50 lg:hidden"
              aria-label="Open navigation menu"
            >
              <Menu className="h-5 w-5" />
            </button>

            <Link
              to="/"
              className="flex items-center focus-visible:rounded"
              aria-label="Univoc Pharma Home"
            >
              <img
                src={logoImg}
                alt="Univoc Pharma"
                className="h-7 sm:h-9 xl:h-10 w-auto object-contain"
                loading="eager"
              />
            </Link>
          </div>

          {/* Centre: Desktop Navigation */}
          <nav
            aria-label="Main navigation"
            className="hidden lg:flex items-center gap-4 xl:gap-6"
          >
            <NavLink to="/" className={navLinkClass} end>
              Home
            </NavLink>
            <NavLink to="/shop" className={navLinkClass}>
              Shop All
            </NavLink>

            {/* Categories Dropdown */}
            <div ref={catDropdownRef} className="relative">
              <button
                type="button"
                onClick={() => setCatOpen((prev) => !prev)}
                aria-expanded={catOpen}
                aria-haspopup="true"
                className="nav-link-underline flex items-center gap-1 whitespace-nowrap text-[12px] xl:text-[13px] font-medium uppercase tracking-[0.08em] text-[#172B42]/80 hover:text-[#0D1F3C]"
              >
                Categories
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-200 ${
                    catOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {catOpen && (
                <div
                  role="menu"
                  className="absolute left-1/2 top-full mt-4 w-72 -translate-x-1/2 rounded-xl border border-[#E2E8F0] bg-white p-2 shadow-[0_16px_40px_rgba(13,31,60,0.08)]"
                >
                  {CATEGORIES.map((cat) => (
                    <button
                      key={cat.id}
                      type="button"
                      role="menuitem"
                      onClick={() => {
                        setCatOpen(false)
                        navigate(`/shop?category=${cat.slug}`)
                      }}
                      className="flex w-full items-center justify-between rounded-lg px-3.5 py-2.5 text-left transition hover:bg-[#FAF7F2]"
                    >
                      <div>
                        <p className="text-sm font-semibold text-[#0D1F3C]">{cat.name}</p>
                        <p className="text-xs text-[#64748B]">{cat.tagline}</p>
                      </div>
                      <ArrowRight className="h-3.5 w-3.5 text-[#103B78]" />
                    </button>
                  ))}
                  <div className="my-1 border-t border-[#E2E8F0]" />
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      setCatOpen(false)
                      navigate('/shop')
                    }}
                    className="flex w-full items-center justify-between rounded-lg px-3.5 py-2 text-left text-xs font-semibold uppercase tracking-wider text-[#103B78] hover:bg-[#DCEEFF]/40"
                  >
                    All Products
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              )}
            </div>

            <NavLink to="/about" className={navLinkClass}>
              About Us
            </NavLink>
            <NavLink to="/business-plan" className={navLinkClass}>
              Business Plan
            </NavLink>
            <NavLink to="/contact" className={navLinkClass}>
              Contact
            </NavLink>
          </nav>

          {/* Right: Inline Animated Pill Search Bar (Desktop) + Action Icons */}
          <div className="flex shrink-0 items-center gap-0.5 sm:gap-2 xl:gap-3">
            {/* Desktop Pill Search Bar (Matches Reference Video) */}
            <div
              ref={inlineSearchRef}
              className="relative hidden lg:block w-48 xl:w-64 2xl:w-72"
            >
              <form
                onSubmit={handleInlineSubmit}
                className="flex h-10 w-full items-center gap-2.5 rounded-full border border-[#E2E8F0] bg-[#F5F7FA] px-3.5 transition-all focus-within:border-[#103B78] focus-within:bg-white focus-within:shadow-[0_4px_16px_rgba(13,31,60,0.06)]"
              >
                <Search className="h-4 w-4 shrink-0 text-[#0D1F3C]/75 stroke-[1.8]" />
                <input
                  type="search"
                  value={inlineQuery}
                  onFocus={() => setInlineFocused(true)}
                  onChange={(e) => {
                    setInlineQuery(e.target.value)
                    setInlineFocused(true)
                  }}
                  placeholder={animatedPlaceholder}
                  aria-label="Search Univoc Pharma products"
                  className="w-full bg-transparent text-[13px] text-[#172B42] placeholder:text-[#64748B] focus:outline-none"
                />
                {inlineQuery && (
                  <button
                    type="button"
                    onClick={() => setInlineQuery('')}
                    aria-label="Clear search"
                    className="text-[#64748B] hover:text-[#0D1F3C]"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
              </form>

              {/* Live Dropdown Suggestions */}
              {inlineFocused && (
                <div className="absolute right-0 top-full mt-2.5 w-80 rounded-2xl border border-[#E2E8F0] bg-white p-2.5 shadow-[0_18px_42px_rgba(13,31,60,0.12)]">
                  <p className="px-2 pb-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#64748B]">
                    {trimmedInline
                      ? `Matching Products (${inlineMatches.length})`
                      : 'Popular Searches'}
                  </p>

                  {inlineMatches.length === 0 ? (
                    <p className="px-2 py-4 text-center text-xs text-[#64748B]">
                      No products matched &ldquo;{inlineQuery}&rdquo;.
                    </p>
                  ) : (
                    <div className="space-y-1">
                      {inlineMatches.map((product) => (
                        <Link
                          key={product.id}
                          to={`/product/${product.slug}`}
                          onClick={() => setInlineFocused(false)}
                          className="flex items-center gap-3 rounded-xl p-2 transition hover:bg-[#FAF7F2]"
                        >
                          <img
                            src={product.image}
                            alt={product.name}
                            className="h-11 w-11 shrink-0 rounded-lg object-cover bg-[#FAF7F2]"
                          />
                          <div className="min-w-0 flex-1">
                            <p className="truncate text-xs font-semibold text-[#0D1F3C]">
                              {product.name}
                            </p>
                            <p className="text-[11px] text-[#64748B]">
                              {product.category} • {formatDemoPrice(product.demoPrice)} (Demo)
                            </p>
                          </div>
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Mobile/Tablet Search Icon Trigger */}
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="inline-flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-full text-[#0D1F3C] transition hover:bg-[#DCEEFF]/60 lg:hidden"
              aria-label="Search products"
            >
              <Search className="h-[18px] w-[18px] stroke-[1.7]" />
            </button>

            <Link
              to="/wishlist"
              className="relative inline-flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-full text-[#0D1F3C] transition hover:bg-[#DCEEFF]/60"
              aria-label={`Wishlist (${wishlist.length} items)`}
            >
              <Heart className="h-[18px] w-[18px] stroke-[1.7]" />
              {wishlist.length > 0 && (
                <span className="absolute -right-0.5 top-0.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#103B78] px-1 text-[10px] font-semibold text-white">
                  {wishlist.length}
                </span>
              )}
            </Link>

            <button
              type="button"
              onClick={() => setIsCartOpen(true)}
              className="relative inline-flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-full text-[#0D1F3C] transition hover:bg-[#DCEEFF]/60"
              aria-label={`Shopping bag (${cartCount} items)`}
            >
              <ShoppingBag className="h-[18px] w-[18px] stroke-[1.7]" />
              {cartCount > 0 && (
                <span className="absolute -right-0.5 top-0.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#0D1F3C] px-1 text-[10px] font-semibold text-white">
                  {cartCount}
                </span>
              )}
            </button>

            <Link
              to={demoUser ? '/account' : '/login'}
              className="inline-flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-full text-[#0D1F3C] transition hover:bg-[#DCEEFF]/60"
              aria-label={demoUser ? 'Customer Account Preview' : 'Sign In'}
            >
              <User className="h-[18px] w-[18px] stroke-[1.7]" />
            </Link>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <div
        className={`fixed inset-0 z-50 lg:hidden transition-opacity duration-300 ${
          mobileOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
        aria-hidden={!mobileOpen}
      >
        <div
          className="absolute inset-0 bg-[#0D1F3C]/35 backdrop-blur-xs"
          onClick={() => setMobileOpen(false)}
        />
        <aside
          className={`relative flex h-full w-80 max-w-[85vw] flex-col bg-white shadow-2xl transition-transform duration-300 ease-out ${
            mobileOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
          aria-label="Mobile navigation"
        >
          <div className="flex items-center justify-between border-b border-[#E2E8F0] px-5 py-4">
            <img src={logoImg} alt="Univoc Pharma" className="h-8 w-auto object-contain" />
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              className="inline-flex h-8 w-8 items-center justify-center rounded-full text-[#0D1F3C] hover:bg-[#FAF7F2]"
              aria-label="Close menu"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <nav className="flex-1 overflow-y-auto px-5 py-6 space-y-1">
            {[
              { to: '/', label: 'Home' },
              { to: '/shop', label: 'Shop All' },
              { to: '/shop?category=face-care', label: 'Face Care' },
              { to: '/shop?category=body-care', label: 'Body Care' },
              { to: '/shop?category=wellness', label: 'Wellness' },
              { to: '/about', label: 'About Us' },
              { to: '/business-plan', label: 'Business Plan' },
              { to: '/contact', label: 'Contact' },
            ].map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="flex items-center justify-between rounded-lg px-3 py-3 text-sm font-medium text-[#172B42] hover:bg-[#FAF7F2] hover:text-[#0D1F3C]"
              >
                {item.label}
                <ArrowRight className="h-4 w-4 text-[#64748B]" />
              </Link>
            ))}
          </nav>

          <div className="border-t border-[#E2E8F0] p-5 space-y-2.5 bg-[#FAF7F2]">
            <Link
              to={demoUser ? '/account' : '/login'}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-[#0D1F3C] px-5 py-2.5 text-sm font-medium text-white"
            >
              <User className="h-4 w-4" />
              {demoUser ? 'Account Preview' : 'Demo Sign In'}
            </Link>
            <Link
              to="/wishlist"
              className="flex w-full items-center justify-center gap-2 rounded-full border border-[#E2E8F0] bg-white px-5 py-2.5 text-sm font-medium text-[#0D1F3C]"
            >
              <Heart className="h-4 w-4" />
              Wishlist ({wishlist.length})
            </Link>
          </div>
        </aside>
      </div>

      {/* Mobile Search Overlay */}
      {searchOpen && <SearchOverlay lazyClose={() => setSearchOpen(false)} />}
    </>
  )
}

function SearchOverlay({ lazyClose }) {
  const [query, setQuery] = useState('')
  const inputRef = useRef(null)
  const navigate = useNavigate()

  useEffect(() => {
    inputRef.current?.focus()
  }, [])

  const q = query.trim().toLowerCase()
  const matches = q
    ? PRODUCTS.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.ingredients.some((i) => i.toLowerCase().includes(q))
      )
    : PRODUCTS.slice(0, 4)

  const handleSubmit = (e) => {
    e.preventDefault()
    lazyClose()
    navigate(q ? `/shop?search=${encodeURIComponent(query.trim())}` : '/shop')
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-[#0D1F3C]/35 px-4 pt-20 backdrop-blur-xs"
      onClick={lazyClose}
      role="dialog"
      aria-modal="true"
      aria-label="Search Univoc Pharma products"
    >
      <div
        className="w-full max-w-2xl rounded-2xl border border-[#E2E8F0] bg-white p-5 sm:p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <form onSubmit={handleSubmit} className="flex items-center gap-3 border-b border-[#E2E8F0] pb-3.5">
          <Search className="h-5 w-5 text-[#64748B]" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search Rice Water, Niacinamide, Kojic Acid, Heartcare..."
            className="w-full bg-transparent text-base text-[#172B42] placeholder:text-[#64748B]/70 focus:outline-none"
          />
          <button
            type="button"
            onClick={lazyClose}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full text-[#64748B] hover:bg-[#FAF7F2] hover:text-[#0D1F3C]"
            aria-label="Close search"
          >
            <X className="h-4 w-4" />
          </button>
        </form>

        <div className="mt-4">
          <p className="mb-2.5 text-xs font-semibold uppercase tracking-wider text-[#64748B]">
            {q ? `Matching Products (${matches.length})` : 'Suggested Products'}
          </p>

          {matches.length === 0 ? (
            <p className="py-6 text-center text-sm text-[#64748B]">
              No products matched "{query}". Try searching by category or ingredient.
            </p>
          ) : (
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {matches.map((product) => (
                <Link
                  key={product.id}
                  to={`/product/${product.slug}`}
                  onClick={lazyClose}
                  className="flex items-center gap-3 rounded-xl border border-transparent p-2 transition hover:border-[#E2E8F0] hover:bg-[#FAF7F2]"
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-14 w-14 rounded-lg object-cover bg-[#FAF7F2]"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-[#0D1F3C]">{product.name}</p>
                    <p className="text-xs text-[#64748B]">
                      {product.category} • {formatDemoPrice(product.demoPrice)} (Demo)
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
