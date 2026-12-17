import { useMemo, useState, useEffect } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { Search, SlidersHorizontal, X, ChevronRight } from 'lucide-react'
import { PRODUCTS } from '../data/products'
import { CATEGORIES } from '../data/categories'
import ProductCard from '../components/products/ProductCard'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

const MAX_DEMO_PRICE = 800

export default function Shop() {
  useDocumentTitle(
    'Shop All Products | Univoc Pharma',
    'Browse Univoc Pharma skincare, body care, and herbal wellness products with category, price, and ingredient filtering.'
  )

  const [searchParams, setSearchParams] = useSearchParams()
  const initialCat = searchParams.get('category') || 'all'
  const initialSearch = searchParams.get('search') || ''

  const [selectedCategory, setSelectedCategory] = useState(initialCat)
  const [searchQuery, setSearchQuery] = useState(initialSearch)
  const [maxPrice, setMaxPrice] = useState(MAX_DEMO_PRICE)
  const [sortBy, setSortBy] = useState('featured')
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false)

  useEffect(() => {
    setSelectedCategory(searchParams.get('category') || 'all')
    setSearchQuery(searchParams.get('search') || '')
  }, [searchParams])

  const updateCategory = (slug) => {
    setSelectedCategory(slug)
    const next = new URLSearchParams(searchParams)
    if (slug === 'all') {
      next.delete('category')
    } else {
      next.set('category', slug)
    }
    setSearchParams(next, { replace: true })
  }

  const clearAllFilters = () => {
    setSelectedCategory('all')
    setSearchQuery('')
    setMaxPrice(MAX_DEMO_PRICE)
    setSortBy('featured')
    setSearchParams({}, { replace: true })
  }

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    const list = PRODUCTS.filter((product) => {
      if (selectedCategory !== 'all' && product.categorySlug !== selectedCategory) {
        return false
      }
      if (product.demoPrice > maxPrice) {
        return false
      }
      if (q) {
        const matchName = product.name.toLowerCase().includes(q)
        const matchCat = product.category.toLowerCase().includes(q)
        const matchIng = product.ingredients.some((i) => i.toLowerCase().includes(q))
        if (!matchName && !matchCat && !matchIng) return false
      }
      return true
    })

    if (sortBy === 'name-asc') {
      return [...list].sort((a, b) => a.name.localeCompare(b.name))
    }
    if (sortBy === 'name-desc') {
      return [...list].sort((a, b) => b.name.localeCompare(a.name))
    }
    if (sortBy === 'price-asc') {
      return [...list].sort((a, b) => a.demoPrice - b.demoPrice)
    }
    if (sortBy === 'price-desc') {
      return [...list].sort((a, b) => b.demoPrice - a.demoPrice)
    }
    return [...list].sort((a, b) => a.featuredOrder - b.featuredOrder)
  }, [selectedCategory, searchQuery, maxPrice, sortBy])

  const activeCategoryObj = CATEGORIES.find((c) => c.slug === selectedCategory)

  const FilterControls = () => (
    <div className="space-y-7">
      {/* Category */}
      <div>
        <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#0D1F3C]">
          Category
        </h3>
        <div className="mt-3 space-y-1.5">
          <button
            type="button"
            onClick={() => updateCategory('all')}
            className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-sm transition ${
              selectedCategory === 'all'
                ? 'bg-[#0D1F3C] font-medium text-white'
                : 'text-[#172B42] hover:bg-[#FAF7F2]'
            }`}
          >
            <span>All Products</span>
            <span className="text-xs opacity-75">{PRODUCTS.length}</span>
          </button>
          {CATEGORIES.map((cat) => {
            const count = PRODUCTS.filter((p) => p.categorySlug === cat.slug).length
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => updateCategory(cat.slug)}
                className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-sm transition ${
                  selectedCategory === cat.slug
                    ? 'bg-[#0D1F3C] font-medium text-white'
                    : 'text-[#172B42] hover:bg-[#FAF7F2]'
                }`}
              >
                <span>{cat.name}</span>
                <span className="text-xs opacity-75">{count}</span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Price Range */}
      <div>
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#0D1F3C]">
            Max Demo Price
          </h3>
          <span className="text-xs font-semibold text-[#103B78]">₹{maxPrice}</span>
        </div>
        <input
          type="range"
          min={200}
          max={MAX_DEMO_PRICE}
          step={50}
          value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          aria-label="Filter by maximum demo price"
          className="mt-3 w-full accent-[#0D1F3C]"
        />
        <div className="mt-1 flex justify-between text-[11px] text-[#64748B]">
          <span>₹200</span>
          <span>₹{MAX_DEMO_PRICE} (Demo)</span>
        </div>
      </div>

      <button
        type="button"
        onClick={clearAllFilters}
        className="w-full rounded-full border border-[#E2E8F0] bg-[#FAF7F2] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#0D1F3C] transition hover:border-[#103B78]"
      >
        Clear Filters
      </button>
    </div>
  )

  return (
    <main className="min-h-screen bg-[#FAF7F2] pb-20">
      {/* Page Header */}
      <div className="border-b border-[#E2E8F0] bg-white">
        <div className="mx-auto max-w-[1380px] px-5 py-10 sm:px-8 lg:px-10">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-[#64748B]">
            <Link to="/" className="hover:text-[#0D1F3C]">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="font-medium text-[#0D1F3C]">
              {activeCategoryObj ? activeCategoryObj.name : 'Shop All'}
            </span>
          </nav>

          <h1 className="section-heading mt-3">
            {activeCategoryObj ? activeCategoryObj.name : 'All Univoc Pharma Products'}
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-[#64748B]">
            {activeCategoryObj
              ? activeCategoryObj.description
              : 'Explore our complete skincare, personal care, and herbal wellness range. Prices displayed are indicative demo values.'}
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="mx-auto max-w-[1380px] px-5 pt-8 sm:px-8 lg:px-10">
        {/* Search & Sort Toolbar */}
        <div className="flex flex-col gap-3 rounded-2xl border border-[#E2E8F0] bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative flex-1 max-w-md">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B]" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by product or ingredient..."
              aria-label="Search products"
              className="w-full rounded-full border border-[#E2E8F0] bg-[#FAF7F2]/60 py-2 pl-10 pr-4 text-sm text-[#172B42] placeholder:text-[#64748B] focus:border-[#103B78] focus:bg-white focus:outline-none"
            />
          </div>

          <div className="flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => setMobileFiltersOpen(true)}
              className="inline-flex items-center gap-2 rounded-full border border-[#E2E8F0] bg-[#FAF7F2] px-4 py-2 text-xs font-semibold text-[#0D1F3C] lg:hidden"
            >
              <SlidersHorizontal className="h-3.5 w-3.5" />
              Filters
            </button>

            <span className="text-xs font-medium text-[#64748B]">
              Showing {filteredProducts.length} of {PRODUCTS.length}
            </span>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              aria-label="Sort products"
              className="rounded-full border border-[#E2E8F0] bg-white px-4 py-2 text-xs font-medium text-[#0D1F3C] focus:border-[#103B78] focus:outline-none"
            >
              <option value="featured">Sort: Featured</option>
              <option value="name-asc">Name: A to Z</option>
              <option value="name-desc">Name: Z to A</option>
              <option value="price-asc">Demo Price: Low to High</option>
              <option value="price-desc">Demo Price: High to Low</option>
            </select>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Desktop Sidebar */}
          <aside className="hidden lg:block lg:col-span-3">
            <div className="sticky top-24 rounded-2xl border border-[#E2E8F0] bg-white p-6">
              <FilterControls />
            </div>
          </aside>

          {/* Product Grid */}
          <div className="lg:col-span-9">
            {filteredProducts.length === 0 ? (
              <div className="flex flex-col items-center justify-center rounded-2xl border border-[#E2E8F0] bg-white px-6 py-16 text-center">
                <p className="font-serif-display text-3xl font-medium text-[#0D1F3C]">
                  No Matching Products Found
                </p>
                <p className="mt-2 max-w-md text-sm text-[#64748B]">
                  Try adjusting your search term, category selection, or demo price limit.
                </p>
                <button
                  type="button"
                  onClick={clearAllFilters}
                  className="mt-6 rounded-full bg-[#0D1F3C] px-6 py-2.5 text-sm font-medium text-white transition hover:bg-[#103B78]"
                >
                  Reset All Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      {mobileFiltersOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Product filters"
        >
          <div
            className="absolute inset-0 bg-[#0D1F3C]/40 backdrop-blur-xs"
            onClick={() => setMobileFiltersOpen(false)}
          />
          <div className="relative flex h-full w-80 max-w-[85vw] flex-col bg-white p-6 shadow-2xl">
            <div className="mb-6 flex items-center justify-between border-b border-[#E2E8F0] pb-3">
              <h2 className="font-serif-display text-2xl font-medium text-[#0D1F3C]">
                Filter Products
              </h2>
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                className="p-1 text-[#64748B] hover:text-[#0D1F3C]"
                aria-label="Close filters"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto">
              <FilterControls />
            </div>
            <button
              type="button"
              onClick={() => setMobileFiltersOpen(false)}
              className="mt-4 w-full rounded-full bg-[#0D1F3C] py-3 text-sm font-medium text-white"
            >
              Show {filteredProducts.length} Products
            </button>
          </div>
        </div>
      )}
    </main>
  )
}
