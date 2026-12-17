import { Link } from 'react-router-dom'
import { Heart, ArrowRight } from 'lucide-react'
import { useStore } from '../context/StoreContext'
import { getProductById } from '../data/products'
import ProductCard from '../components/products/ProductCard'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

export default function Wishlist() {
  useDocumentTitle('Wishlist | Univoc Pharma', 'Your saved Univoc Pharma products.')
  const { wishlist } = useStore()
  const savedProducts = wishlist.map((id) => getProductById(id)).filter(Boolean)

  return (
    <main className="min-h-screen bg-[#FAF7F2] py-12 sm:py-16">
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
        <h1 className="section-heading">Saved Wishlist</h1>
        <p className="mt-1 text-sm text-[#64748B]">
          Products you save remain available in your browser via LocalStorage.
        </p>

        {savedProducts.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-[#E2E8F0] bg-white p-12 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#DCEEFF] text-[#103B78]">
              <Heart className="h-7 w-7" />
            </div>
            <h2 className="mt-4 font-serif-display text-3xl font-medium text-[#0D1F3C]">
              Your wishlist is empty
            </h2>
            <p className="mt-2 text-sm text-[#64748B]">
              Tap the heart icon on any Univoc Pharma product to save it here for quick access.
            </p>
            <Link
              to="/shop"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#0D1F3C] px-7 py-3 text-sm font-medium text-white transition hover:bg-[#103B78]"
            >
              <span>Browse Products</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {savedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </main>
  )
}
