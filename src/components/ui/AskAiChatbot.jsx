import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ChevronLeft, ShoppingBag, Send, RotateCcw } from 'lucide-react'
import logoImg from '../../assets/logo/univoc-logo-transparent.png'
import { PRODUCTS, getProductById } from '../../data/products'
import { useStore } from '../../context/StoreContext'
import { formatDemoPrice } from '../../utils/formatters'

const QUICK_PROMPTS = [
  'Oily skin? Find a face wash',
  'Brightening serum & soap picks',
  'Make me a simple routine',
  'Body care & herbal wellness picks',
]

function buildAssistantReply(rawText) {
  const q = rawText.toLowerCase()

  if (q.includes('oily') || q.includes('wash') || q.includes('cleanser') || q.includes('face wash')) {
    return {
      text: 'For daily facial cleansing, start with our Rice Water & Niacinamide Face Wash (100 ml), and pair it with the lightweight Brightening Gel Moisturizer (50 g).',
      productIds: ['rice-water-face-wash', 'brightening-gel-moisturizer'],
    }
  }

  if (q.includes('routine') || q.includes('simple') || q.includes('trio') || q.includes('rice')) {
    return {
      text: 'Here is a simple 3-step everyday facial care routine from our Rice Water Collection: Cleanse with the Face Wash (100 ml), apply the Niacinamide 5% Face Serum (30 ml), and finish with the Gel Moisturizer (50 g).',
      productIds: [
        'rice-water-face-wash',
        'rice-essence-face-serum',
        'brightening-gel-moisturizer',
      ],
    }
  }

  if (
    q.includes('soap') ||
    q.includes('kojic') ||
    q.includes('serum') ||
    q.includes('bright') ||
    q.includes('turmeric') ||
    q.includes('vitamin c') ||
    q.includes('glow')
  ) {
    return {
      text: 'Here are our top picks featuring Niacinamide, Rice Essence, Kojic Acid, Vitamin C, and Turmeric:',
      productIds: ['rice-essence-face-serum', 'kojic-acid-brightening-soap'],
    }
  }

  if (
    q.includes('body') ||
    q.includes('lotion') ||
    q.includes('dry') ||
    q.includes('winter') ||
    q.includes('cocoa') ||
    q.includes('wellness') ||
    q.includes('syrup') ||
    q.includes('heart')
  ) {
    return {
      text: 'For daily body moisture and herbal wellness, explore Floral Luxe Perfume Body Lotion (300 ml) with Cocoa Butter & Niacinamide, alongside our 500 ml Premium Herbal Heartcare Syrup.',
      productIds: ['floral-luxe-body-lotion', 'herbal-heartcare-syrup'],
    }
  }

  if (q.includes('plan') || q.includes('package') || q.includes('bv') || q.includes('join')) {
    return {
      text: 'You can review all Univoc Pharma joining packages (Starter 1,000 BV, Growth 2,500 BV, Premium 5,000 BV, and Education Package ₹12,500 / 3,000 BV) on our Business Plan page.',
      linkTo: { to: '/business-plan', label: 'View Business Plan' },
      productIds: [],
    }
  }

  // Fallback keyword search across product names, categories, and ingredients
  const matched = PRODUCTS.filter(
    (p) =>
      p.name.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.ingredients.some((i) => i.toLowerCase().includes(q))
  )

  if (matched.length > 0) {
    return {
      text: `Here is what matched "${rawText}" in the Univoc Pharma catalogue:`,
      productIds: matched.slice(0, 3).map((p) => p.id),
    }
  }

  return {
    text: 'Here are our most-explored Univoc Pharma essentials across Face Care, Body Care, and Wellness:',
    productIds: [
      'rice-water-face-wash',
      'floral-luxe-body-lotion',
      'herbal-heartcare-syrup',
    ],
  }
}

export default function AskAiChatbot() {
  const { cartCount, setIsCartOpen, addToCart } = useStore()
  const [isOpen, setIsOpen] = useState(false)
  const [input, setInput] = useState('')
  const [messages, setMessages] = useState([])
  const scrollEndRef = useRef(null)
  const inputRef = useRef(null)

  useEffect(() => {
    if (!isOpen) return
    const onKey = (e) => {
      if (e.key === 'Escape') setIsOpen(false)
    }
    window.addEventListener('keydown', onKey)
    const timer = setTimeout(() => inputRef.current?.focus(), 180)
    return () => {
      window.removeEventListener('keydown', onKey)
      clearTimeout(timer)
    }
  }, [isOpen])

  useEffect(() => {
    scrollEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const sendPrompt = (text) => {
    const trimmed = text.trim()
    if (!trimmed) return
    const userMsg = { id: Date.now(), role: 'user', text: trimmed }
    const reply = buildAssistantReply(trimmed)
    const botMsg = { id: Date.now() + 1, role: 'assistant', ...reply }
    setMessages((prev) => [...prev, userMsg, botMsg])
    setInput('')
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    sendPrompt(input)
  }

  return (
    <>
      {/* Sticky Bottom-Right Living Orb Launcher (Matches Reference Video, Univoc Theme) */}
      {!isOpen && (
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          aria-label="Open Univoc Pharma Ask AI Assistant"
          className="ask-ai-orb group fixed bottom-5 right-5 z-50 flex h-[68px] w-[68px] items-center justify-center rounded-full p-[3px] transition-transform duration-300 hover:scale-105 active:scale-95 focus-visible:ring-2 focus-visible:ring-[#103B78]"
          style={{
            background:
              'linear-gradient(145deg, #B8D8F3 0%, #103B78 48%, #0D1F3C 100%)',
          }}
        >
          {/* Swirling internal fluid sphere matching reference orb */}
          <span
            className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-full bg-[#0D1F3C]"
            aria-hidden="true"
          >
            <span
              className="ask-ai-orb-fluid absolute -inset-3 rounded-full opacity-95"
              style={{
                background:
                  'conic-gradient(from 0deg at 50% 50%, #0D1F3C 0deg, #103B78 90deg, #5AA6E8 165deg, #DCEEFF 215deg, #C5A047 265deg, #103B78 320deg, #0D1F3C 360deg)',
              }}
            />
            {/* Glossy top-dome specular highlight */}
            <span
              className="pointer-events-none absolute inset-0 rounded-full"
              style={{
                background:
                  'radial-gradient(circle at 35% 22%, rgba(255,255,255,0.62) 0%, rgba(184,216,243,0.18) 38%, rgba(13,31,60,0.45) 100%)',
              }}
            />

            {/* White Speech Bubble with "ASK AI" */}
            <span className="relative z-10 flex items-center justify-center drop-shadow-sm transition-transform duration-300 group-hover:scale-105">
              <svg
                viewBox="0 0 64 52"
                className="h-10 w-12"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M14 10H50C55.5228 10 60 14.4772 60 20V30C60 35.5228 55.5228 40 50 40H23L13 47V40H14C8.47715 40 4 35.5228 4 30V20C4 14.4772 8.47715 10 14 10Z"
                  fill="#FFFFFF"
                />
                <text
                  x="32"
                  y="29"
                  textAnchor="middle"
                  fill="#0D1F3C"
                  fontSize="12.5"
                  fontFamily="Manrope, sans-serif"
                  letterSpacing="0.03em"
                >
                  <tspan fontWeight="500">ASK </tspan>
                  <tspan fontWeight="800">AI</tspan>
                </text>
              </svg>
            </span>
          </span>
        </button>
      )}

      {/* Opened Chatbot Widget (Matches Reference Image Layout with Univoc Pharma Theme & Content) */}
      {isOpen && (
        <div
          className="fixed bottom-4 right-4 z-[80] flex h-[610px] max-h-[calc(100vh-2rem)] w-[calc(100vw-2rem)] max-w-[400px] flex-col overflow-hidden rounded-3xl border border-[#E2E8F0] bg-white shadow-[0_24px_60px_rgba(13,31,60,0.22)]"
          role="dialog"
          aria-modal="false"
          aria-label="Univoc Pharma Care Assistant"
        >
          {/* Top Navy Header Bar */}
          <div className="flex items-center justify-between bg-[#0D1F3C] px-4 py-3.5 text-white">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close assistant"
                className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 text-white transition hover:bg-white/20"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              <div className="relative flex items-center">
                <div className="rounded-lg bg-white px-2.5 py-1">
                  <img
                    src={logoImg}
                    alt="Univoc Pharma"
                    className="h-5 w-auto object-contain"
                  />
                </div>
                <span
                  className="absolute -bottom-1 -right-1 h-3 w-3 rounded-full border-2 border-[#0D1F3C] bg-[#34D399]"
                  title="Assistant Online"
                />
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                setIsOpen(false)
                setIsCartOpen(true)
              }}
              aria-label={`Open shopping bag (${cartCount} items)`}
              className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 text-white transition hover:bg-white/20"
            >
              <ShoppingBag className="h-4.5 w-4.5" />
              {cartCount > 0 && (
                <span className="absolute -right-1 -top-1 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#C5A047] px-1 text-[10px] font-bold text-[#0D1F3C]">
                  {cartCount}
                </span>
              )}
            </button>
          </div>

          {/* Main Scrollable Area */}
          <div className="flex-1 overflow-y-auto px-5 py-6">
            {messages.length === 0 ? (
              <div className="flex h-full flex-col justify-center">
                <div className="text-center">
                  <h2 className="font-serif-display text-[26px] font-medium leading-tight text-[#0D1F3C]">
                    Let&apos;s sort out your skin, body &amp; more
                  </h2>
                  <p className="mt-2 text-xs leading-relaxed text-[#64748B]">
                    Tell Univoc Care what you&apos;re looking for and get product picks made for you.
                  </p>
                </div>

                {/* 4 Pill Suggestion Prompts */}
                <div className="mt-7 space-y-3">
                  {QUICK_PROMPTS.map((prompt, index) => (
                    <button
                      key={prompt}
                      type="button"
                      onClick={() => sendPrompt(prompt)}
                      className={`group flex w-full items-center gap-3.5 rounded-full border px-4 py-3 text-left text-[13.5px] font-medium text-[#172B42] shadow-[0_3px_12px_rgba(13,31,60,0.05)] transition hover:border-[#103B78]/40 hover:shadow-[0_6px_18px_rgba(16,59,120,0.1)] ${
                        index === 0
                          ? 'border-[#B8D8F3] bg-gradient-to-r from-[#F4F9FF] via-[#DCEEFF]/45 to-[#FAF7F2]'
                          : 'border-[#E2E8F0] bg-[#FAF7F2]/60 hover:bg-white'
                      }`}
                    >
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#E2E8F0] bg-white text-[#103B78] transition group-hover:bg-[#0D1F3C] group-hover:text-white">
                        <Send className="h-3.5 w-3.5" />
                      </span>
                      <span>{prompt}</span>
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={() => setMessages([])}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#E2E8F0] bg-[#FAF7F2] px-3 py-1 text-[11px] font-medium text-[#64748B] hover:text-[#0D1F3C]"
                  >
                    <RotateCcw className="h-3 w-3" />
                    <span>All Suggestions</span>
                  </button>
                </div>

                {messages.map((msg) =>
                  msg.role === 'user' ? (
                    <div key={msg.id} className="flex justify-end">
                      <div className="max-w-[82%] rounded-2xl rounded-br-xs bg-[#0D1F3C] px-4 py-2.5 text-sm text-white">
                        {msg.text}
                      </div>
                    </div>
                  ) : (
                    <div key={msg.id} className="space-y-2.5">
                      <div className="max-w-[92%] rounded-2xl rounded-bl-xs border border-[#E2E8F0] bg-[#FAF7F2] px-4 py-3 text-sm leading-relaxed text-[#172B42]">
                        {msg.text}
                      </div>

                      {msg.linkTo && (
                        <Link
                          to={msg.linkTo.to}
                          onClick={() => setIsOpen(false)}
                          className="inline-block rounded-full bg-[#103B78] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0D1F3C]"
                        >
                          {msg.linkTo.label} →
                        </Link>
                      )}

                      {msg.productIds?.length > 0 && (
                        <div className="space-y-2">
                          {msg.productIds.map((pid) => {
                            const product = getProductById(pid)
                            if (!product) return null
                            return (
                              <div
                                key={product.id}
                                className="flex items-center gap-3 rounded-2xl border border-[#E2E8F0] bg-white p-2.5 shadow-xs"
                              >
                                <Link
                                  to={`/product/${product.slug}`}
                                  onClick={() => setIsOpen(false)}
                                  className="h-14 w-14 shrink-0 overflow-hidden rounded-xl bg-[#FAF7F2]"
                                >
                                  <img
                                    src={product.image}
                                    alt={product.name}
                                    className="h-full w-full object-cover"
                                  />
                                </Link>
                                <div className="min-w-0 flex-1">
                                  <Link
                                    to={`/product/${product.slug}`}
                                    onClick={() => setIsOpen(false)}
                                    className="block truncate text-xs font-semibold text-[#0D1F3C] hover:text-[#103B78]"
                                  >
                                    {product.name}
                                  </Link>
                                  <p className="text-[11px] text-[#64748B]">
                                    {product.size} • {formatDemoPrice(product.demoPrice)} (Demo)
                                  </p>
                                </div>
                                <button
                                  type="button"
                                  onClick={() => addToCart(product.id, 1, false)}
                                  className="shrink-0 rounded-full bg-[#0D1F3C] px-3 py-1.5 text-[11px] font-medium text-white transition hover:bg-[#103B78]"
                                >
                                  Add
                                </button>
                              </div>
                            )
                          })}
                        </div>
                      )}
                    </div>
                  )
                )}
                <div ref={scrollEndRef} />
              </div>
            )}
          </div>

          {/* Bottom Rounded Input Box (Matches Reference Border & Send Icon) */}
          <div className="border-t border-[#E2E8F0]/70 bg-white px-4 py-3.5">
            <form
              onSubmit={handleSubmit}
              className="flex items-center gap-2 rounded-2xl border-2 border-[#103B78]/75 bg-white px-3.5 py-2 focus-within:border-[#0D1F3C]"
            >
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder='"rice water face wash" or "body lotion"...'
                aria-label="Ask Univoc Pharma assistant"
                className="w-full bg-transparent text-sm text-[#172B42] placeholder:text-[#64748B]/75 focus:outline-none"
              />
              <button
                type="submit"
                disabled={!input.trim()}
                aria-label="Send message"
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition ${
                  input.trim()
                    ? 'bg-[#0D1F3C] text-white hover:bg-[#103B78]'
                    : 'bg-[#94A3B8]/55 text-white cursor-not-allowed'
                }`}
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  )
}
