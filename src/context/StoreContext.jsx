import { createContext, useContext, useEffect, useState, useCallback } from 'react'
import { getProductById } from '../data/products'
import { generateDemoOrderId } from '../utils/formatters'

const StoreContext = createContext(null)

const STORAGE_KEYS = {
  CART: 'univoc_demo_cart_v1',
  WISHLIST: 'univoc_demo_wishlist_v1',
  RECENT: 'univoc_demo_recent_v1',
  USER: 'univoc_demo_user_v1',
  ORDERS: 'univoc_demo_orders_v1',
}

const DEFAULT_DEMO_ORDERS = [
  {
    id: 'UVP-DEMO-482910',
    date: 'Prototype Sample Order',
    status: 'Demo Order Recorded',
    paymentMethod: 'Demo Card / Sample Checkout',
    items: [
      { id: 'rice-water-face-wash', quantity: 1, demoPrice: 349 },
      { id: 'rice-essence-face-serum', quantity: 1, demoPrice: 599 },
    ],
    subtotal: 948,
    customer: {
      fullName: 'Aarav Mehta (Sample)',
      email: 'demo.customer@example.com',
      phone: '+91 90000 00000',
      address: 'Sample Avenue 14, Demo City',
      city: 'Demo City',
      state: 'Demo State',
      pincode: '400001',
    },
  },
]

function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : fallback
  } catch {
    return fallback
  }
}

export function StoreProvider({ children }) {
  const [cart, setCart] = useState(() => readStorage(STORAGE_KEYS.CART, []))
  const [wishlist, setWishlist] = useState(() => readStorage(STORAGE_KEYS.WISHLIST, []))
  const [recentlyViewed, setRecentlyViewed] = useState(() => readStorage(STORAGE_KEYS.RECENT, []))
  const [demoUser, setDemoUser] = useState(() => readStorage(STORAGE_KEYS.USER, null))
  const [demoOrders, setDemoOrders] = useState(() =>
    readStorage(STORAGE_KEYS.ORDERS, DEFAULT_DEMO_ORDERS)
  )

  const [isCartOpen, setIsCartOpen] = useState(false)
  const [quickViewProduct, setQuickViewProduct] = useState(null)
  const [toast, setToast] = useState(null)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(cart))
    } catch {}
  }, [cart])

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.WISHLIST, JSON.stringify(wishlist))
    } catch {}
  }, [wishlist])

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.RECENT, JSON.stringify(recentlyViewed))
    } catch {}
  }, [recentlyViewed])

  useEffect(() => {
    try {
      if (demoUser) {
        localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(demoUser))
      } else {
        localStorage.removeItem(STORAGE_KEYS.USER)
      }
    } catch {}
  }, [demoUser])

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(demoOrders))
    } catch {}
  }, [demoOrders])

  const showToast = useCallback((message, type = 'info') => {
    setToast({ id: Date.now(), message, type })
  }, [])

  useEffect(() => {
    if (!toast) return
    const timer = setTimeout(() => setToast(null), 3200)
    return () => clearTimeout(timer)
  }, [toast])

  const addToCart = useCallback(
    (productId, quantity = 1, openDrawer = true) => {
      const product = getProductById(productId)
      if (!product) return
      setCart((prev) => {
        const existing = prev.find((item) => item.id === productId)
        if (existing) {
          return prev.map((item) =>
            item.id === productId ? { ...item, quantity: item.quantity + quantity } : item
          )
        }
        return [...prev, { id: productId, quantity }]
      })
      showToast(`Added ${product.shortName} to your bag`, 'success')
      if (openDrawer) setIsCartOpen(true)
    },
    [showToast]
  )

  const updateCartQuantity = useCallback(
    (productId, quantity) => {
      if (quantity <= 0) {
        const product = getProductById(productId)
        setCart((prev) => prev.filter((item) => item.id !== productId))
        if (product) showToast(`Removed ${product.shortName} from your bag`, 'info')
        return
      }
      setCart((prev) =>
        prev.map((item) => (item.id === productId ? { ...item, quantity } : item))
      )
    },
    [showToast]
  )

  const removeFromCart = useCallback(
    (productId) => {
      const product = getProductById(productId)
      setCart((prev) => prev.filter((item) => item.id !== productId))
      if (product) showToast(`Removed ${product.shortName} from your bag`, 'info')
    },
    [showToast]
  )

  const clearCart = useCallback(() => {
    setCart([])
  }, [])

  const toggleWishlist = useCallback(
    (productId) => {
      const product = getProductById(productId)
      if (!product) return
      setWishlist((prev) => {
        const exists = prev.includes(productId)
        if (exists) {
          showToast(`Removed ${product.shortName} from wishlist`, 'info')
          return prev.filter((id) => id !== productId)
        }
        showToast(`Saved ${product.shortName} to wishlist`, 'success')
        return [...prev, productId]
      })
    },
    [showToast]
  )

  const isWishlisted = useCallback(
    (productId) => wishlist.includes(productId),
    [wishlist]
  )

  const markRecentlyViewed = useCallback((productId) => {
    setRecentlyViewed((prev) => [productId, ...prev.filter((id) => id !== productId)].slice(0, 4))
  }, [])

  const loginDemoUser = useCallback(
    ({ name, email }) => {
      // Never store passwords anywhere — prototype session profile only
      setDemoUser({
        name: name || 'Demo Customer',
        email: email || 'demo.customer@example.com',
        mode: 'Prototype Preview',
        savedAddress: {
          fullName: name || 'Demo Customer',
          address: 'Sample Residency 24, Demo Avenue',
          city: 'Demo City',
          state: 'Demo State',
          pincode: '400001',
          phone: '+91 90000 00000',
        },
      })
      showToast('Signed in to Demo Customer preview', 'success')
    },
    [showToast]
  )

  const logoutDemoUser = useCallback(() => {
    setDemoUser(null)
    showToast('Signed out of Demo preview', 'info')
  }, [showToast])

  const placeDemoOrder = useCallback(
    ({ customer, paymentMethod }) => {
      const items = cart
        .map((item) => {
          const p = getProductById(item.id)
          return p ? { id: p.id, quantity: item.quantity, demoPrice: p.demoPrice } : null
        })
        .filter(Boolean)
      const subtotal = items.reduce((sum, item) => sum + item.demoPrice * item.quantity, 0)
      const newOrder = {
        id: generateDemoOrderId(),
        date: new Date().toLocaleDateString('en-IN', {
          day: '2-digit',
          month: 'short',
          year: 'numeric',
        }),
        status: 'Demo Order Confirmed',
        paymentMethod,
        items,
        subtotal,
        customer,
      }
      setDemoOrders((prev) => [newOrder, ...prev])
      setCart([])
      return newOrder
    },
    [cart]
  )

  const cartItemsDetailed = cart
    .map((item) => {
      const product = getProductById(item.id)
      return product ? { ...product, quantity: item.quantity } : null
    })
    .filter(Boolean)

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0)
  const cartSubtotal = cartItemsDetailed.reduce(
    (sum, item) => sum + item.demoPrice * item.quantity,
    0
  )

  return (
    <StoreContext.Provider
      value={{
        cart,
        cartItemsDetailed,
        cartCount,
        cartSubtotal,
        wishlist,
        recentlyViewed,
        demoUser,
        demoOrders,
        isCartOpen,
        setIsCartOpen,
        quickViewProduct,
        setQuickViewProduct,
        toast,
        showToast,
        addToCart,
        updateCartQuantity,
        removeFromCart,
        clearCart,
        toggleWishlist,
        isWishlisted,
        markRecentlyViewed,
        loginDemoUser,
        logoutDemoUser,
        placeDemoOrder,
      }}
    >
      {children}
    </StoreContext.Provider>
  )
}

export function useStore() {
  const ctx = useContext(StoreContext)
  if (!ctx) throw new Error('useStore must be used within StoreProvider')
  return ctx
}
