import { lazy, Suspense, useCallback, useEffect, useState } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import { StoreProvider } from './context/StoreContext'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import CartDrawer from './components/cart/CartDrawer'
import QuickViewModal from './components/products/QuickViewModal'
import Toast from './components/ui/Toast'
import AskAiChatbot from './components/ui/AskAiChatbot'
import BrandIntroOverlay from './components/home/BrandIntroOverlay'
import Home from './pages/Home'

const Shop = lazy(() => import('./pages/Shop'))
const ProductDetails = lazy(() => import('./pages/ProductDetails'))
const Cart = lazy(() => import('./pages/Cart'))
const Wishlist = lazy(() => import('./pages/Wishlist'))
const Checkout = lazy(() => import('./pages/Checkout'))
const OrderConfirmation = lazy(() => import('./pages/OrderConfirmation'))
const About = lazy(() => import('./pages/About'))
const BusinessPlan = lazy(() => import('./pages/BusinessPlan'))
const Contact = lazy(() => import('./pages/Contact'))
const Login = lazy(() => import('./pages/Login'))
const Register = lazy(() => import('./pages/Register'))
const Account = lazy(() => import('./pages/Account'))
const PolicyPage = lazy(() => import('./pages/PolicyPage'))
const NotFound = lazy(() => import('./pages/NotFound'))

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

function PageFallback() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center bg-[#FAF7F2]">
      <div className="h-8 w-8 animate-spin rounded-full border-2 border-[#DCEEFF] border-t-[#0D1F3C]" />
    </div>
  )
}

function AppShell() {
  const location = useLocation()
  const [introDone, setIntroDone] = useState(false)
  const [heroReady, setHeroReady] = useState(false)

  const handleRevealHero = useCallback(() => {
    setHeroReady(true)
  }, [])

  const handleIntroComplete = useCallback(() => {
    setHeroReady(true)
    setIntroDone(true)
  }, [])

  const showIntroOverlay = !introDone && location.pathname === '/'

  useEffect(() => {
    if (!introDone && location.pathname !== '/') {
      handleIntroComplete()
    }
  }, [introDone, location.pathname, handleIntroComplete])

  return (
    <div className="flex min-h-screen flex-col bg-[#FAF7F2] text-[#172B42]">
      <ScrollToTop />
      {showIntroOverlay && (
        <BrandIntroOverlay
          onRevealHero={handleRevealHero}
          onComplete={handleIntroComplete}
        />
      )}

      <Navbar introDone={heroReady || location.pathname !== '/'} />

      <div className="flex-1">
        <Suspense fallback={<PageFallback />}>
          <Routes>
            <Route path="/" element={<Home introDone={heroReady} />} />
            <Route path="/shop" element={<Shop />} />
            <Route path="/product/:slug" element={<ProductDetails />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/wishlist" element={<Wishlist />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/order-confirmation" element={<OrderConfirmation />} />
            <Route path="/about" element={<About />} />
            <Route path="/business-plan" element={<BusinessPlan />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/account" element={<Account />} />
            <Route path="/policy/privacy" element={<PolicyPage type="privacy" />} />
            <Route path="/policy/terms" element={<PolicyPage type="terms" />} />
            <Route
              path="/policy/shipping-returns"
              element={<PolicyPage type="shipping-returns" />}
            />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </div>

      <Footer />
      <CartDrawer />
      <QuickViewModal />
      <Toast />
      <AskAiChatbot />
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <StoreProvider>
        <AppShell />
      </StoreProvider>
    </BrowserRouter>
  )
}
