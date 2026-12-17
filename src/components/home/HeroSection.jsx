import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { ArrowRight } from 'lucide-react'
import { HERO_PRODUCT_CUTOUT } from '../../data/products'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'

export default function HeroSection({ introDone = true }) {
  const heroRef = useRef(null)
  const line1Ref = useRef(null)
  const line2Ref = useRef(null)
  const subcopyRef = useRef(null)
  const wavesRef = useRef(null)
  const productWrapRef = useRef(null)
  const productFloatRef = useRef(null)
  const arrowPathRef = useRef(null)
  const arrowHeadRef = useRef(null)
  const ctaRef = useRef(null)
  const spotlightRef = useRef(null)
  const everydayRef = useRef(null)
  const reducedMotion = usePrefersReducedMotion()

  useEffect(() => {
    if (reducedMotion) {
      return
    }

    const ctx = gsap.context(() => {
      const path = arrowPathRef.current
      const pathLength = path ? path.getTotalLength() : 320

      gsap.set([line1Ref.current, line2Ref.current], { yPercent: 108 })
      gsap.set(subcopyRef.current?.children || [], { opacity: 0, y: 14 })
      gsap.set(productWrapRef.current, {
        opacity: 0,
        y: 80,
        scale: 0.9,
        rotation: -3,
      })
      if (path) {
        gsap.set(path, {
          strokeDasharray: pathLength,
          strokeDashoffset: pathLength,
        })
      }
      gsap.set(arrowHeadRef.current, { opacity: 0, scale: 0.6 })
      gsap.set(ctaRef.current, { opacity: 0, y: 16, scale: 0.96 })
      gsap.set([spotlightRef.current, everydayRef.current], { opacity: 0, y: 18 })

      if (!introDone) {
        gsap.set(wavesRef.current, { opacity: 1, y: 0 })
        return
      }

      const tl = gsap.timeline({ delay: 0.12 })

      tl.to([line1Ref.current, line2Ref.current], {
        yPercent: 0,
        duration: 0.85,
        stagger: 0.12,
        ease: 'power3.out',
      })
        .to(
          subcopyRef.current?.children || [],
          {
            opacity: 1,
            y: 0,
            duration: 0.65,
            stagger: 0.1,
            ease: 'power3.out',
          },
          '-=0.5'
        )
        .to(
          productWrapRef.current,
          {
            opacity: 1,
            y: 0,
            scale: 1,
            rotation: -12,
            duration: 1.05,
            ease: 'power3.out',
          },
          '-=0.45'
        )
        .to(
          path,
          {
            strokeDashoffset: 0,
            duration: 0.75,
            ease: 'power2.inOut',
          },
          '-=0.45'
        )
        .to(
          arrowHeadRef.current,
          {
            opacity: 1,
            scale: 1,
            duration: 0.25,
            ease: 'power2.out',
          },
          '-=0.12'
        )
        .to(
          ctaRef.current,
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.55,
            ease: 'power3.out',
          },
          '-=0.25'
        )
        .to(
          [spotlightRef.current, everydayRef.current],
          {
            opacity: 1,
            y: 0,
            duration: 0.65,
            stagger: 0.14,
            ease: 'power3.out',
          },
          '-=0.4'
        )

      // Gentle continuous sine yoyo float once product settles (no continuous rotation)
      tl.add(() => {
        gsap.to(productFloatRef.current, {
          y: -8,
          duration: 3.4,
          ease: 'sine.inOut',
          repeat: -1,
          yoyo: true,
        })
      })
    }, heroRef)

    return () => ctx.revert()
  }, [introDone, reducedMotion])

  return (
    <section
      ref={heroRef}
      className="hero-silk-surface relative overflow-hidden border-b border-[#E2E8F0]/70"
      aria-label="Univoc Pharma Featured Skincare Hero"
    >
      {/* Flowing Silk & Water Layered SVG Waves */}
      <div
        ref={wavesRef}
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[56%] sm:h-[62%] lg:h-[66%]"
        aria-hidden="true"
      >
        <div
          className="absolute right-[-8%] bottom-[8%] h-[360px] w-[520px] rounded-full opacity-55 blur-3xl"
          style={{
            background:
              'radial-gradient(circle, rgba(235,214,180,0.62) 0%, rgba(250,247,242,0) 70%)',
          }}
        />
        <svg viewBox="0 0 1440 520" preserveAspectRatio="none" className="h-full w-full">
          <defs>
            <linearGradient id="silkBlueA" x1="0%" y1="30%" x2="100%" y2="85%">
              <stop offset="0%" stopColor="#9EC9EE" stopOpacity="0.58" />
              <stop offset="45%" stopColor="#DCEEFF" stopOpacity="0.72" />
              <stop offset="100%" stopColor="#F5EBDC" stopOpacity="0.65" />
            </linearGradient>
            <linearGradient id="silkBlueB" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#72B2E4" stopOpacity="0.46" />
              <stop offset="52%" stopColor="#CFE6FA" stopOpacity="0.52" />
              <stop offset="100%" stopColor="#FAF7F2" stopOpacity="0.45" />
            </linearGradient>
            <linearGradient id="silkRim" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.85" />
              <stop offset="50%" stopColor="#DCEEFF" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.15" />
            </linearGradient>
          </defs>

          <path
            d="M0,340 C260,210 560,150 910,235 C1150,295 1310,210 1440,145 L1440,520 L0,520 Z"
            fill="url(#silkBlueA)"
          />
          <path
            d="M0,455 C240,295 540,220 870,290 C1120,342 1300,420 1440,385 L1440,520 L0,520 Z"
            fill="url(#silkBlueB)"
          />
          <path
            d="M-20,440 C250,285 560,215 885,286 C1130,338 1310,410 1460,378"
            fill="none"
            stroke="url(#silkRim)"
            strokeWidth="2.5"
          />
        </svg>
      </div>

      {/* Desktop Composition (true centered large product matching reference video) */}
      <div className="relative z-10 mx-auto hidden min-h-[670px] lg:flex lg:min-h-[calc(100vh-72px)] lg:max-h-[880px] max-w-[1380px] flex-col justify-between px-10 pt-10 pb-12 xl:px-14 xl:pt-12">
        {/* Left-Upper Editorial Headline + Product Intro */}
        <div className="max-w-md pt-1">
          <h1 className="hero-headline tracking-tight">
            <span className="block overflow-hidden">
              <span ref={line1Ref} className="block">
                CARE FOR
              </span>
            </span>
            <span className="block overflow-hidden">
              <span ref={line2Ref} className="block">
                YOUR SKIN.
              </span>
            </span>
          </h1>

          <div
            ref={subcopyRef}
            className="mt-5 max-w-xs space-y-1.5 text-[15px] leading-relaxed text-[#172B42]/80"
          >
            <p className="font-semibold tracking-wide text-[#103B78]">
              Rice Water &amp; Niacinamide
            </p>
            <p>Discover everyday skincare with the Univoc Pharma collection.</p>
          </div>
        </div>

        {/* True Centered Large Floating Product with Tactile Cursor Hover */}
        <div
          ref={productWrapRef}
          className="absolute left-1/2 bottom-8 xl:bottom-10 z-20 -translate-x-1/2"
          style={{ transform: 'rotate(-12deg)' }}
        >
          <div ref={productFloatRef} className="relative">
            <Link
              to="/product/rice-water-niacinamide-face-wash"
              aria-label="View Rice Water and Niacinamide Face Wash 100 ml"
              className="group relative block cursor-pointer transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.045] hover:-translate-y-2.5 hover:rotate-[2.5deg] focus-visible:rounded-3xl"
            >
              <img
                src={HERO_PRODUCT_CUTOUT}
                alt="Univoc Pharma Rice Water and Niacinamide Face Wash 100 ml"
                className="h-[465px] w-auto lg:h-[505px] xl:h-[565px] object-contain drop-shadow-[0_28px_38px_rgba(13,31,60,0.18)] transition-all duration-500 group-hover:drop-shadow-[0_38px_52px_rgba(13,31,60,0.26)] select-none"
                loading="eager"
                decoding="sync"
              />

              {/* Subtle tactile hover badge */}
              <span
                className="pointer-events-none absolute left-1/2 bottom-6 -translate-x-1/2 translate-y-2 whitespace-nowrap rounded-full border border-[#B8D8F3] bg-white/95 px-4 py-1.5 text-[11px] font-semibold tracking-wide text-[#0D1F3C] opacity-0 shadow-md backdrop-blur-xs transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100"
                style={{ transform: 'rotate(9.5deg)' }}
              >
                Explore 100 ml Face Wash →
              </span>
            </Link>
          </div>
          {/* Soft ground contact shadow */}
          <div
            className="mx-auto -mt-3 h-5 w-48 rounded-full bg-[#0D1F3C]/18 blur-md"
            aria-hidden="true"
          />
        </div>

        {/* Upper-Right Ingredient Spotlight (hugging centered tube) */}
        <div
          ref={spotlightRef}
          className="pointer-events-auto absolute right-10 top-[24%] xl:right-16 xl:top-[25%] z-20 max-w-[235px] text-left"
          style={{ transform: 'rotate(-4deg)' }}
        >
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C5A047]">
            Ingredient Spotlight
          </p>
          <p className="mt-1.5 font-serif-display text-2xl xl:text-[28px] font-medium text-[#0D1F3C] leading-tight">
            Rice Water
          </p>
          <p className="font-serif-display text-2xl xl:text-[28px] font-medium text-[#103B78] leading-tight">
            Niacinamide
          </p>
          <p className="mt-2 text-xs leading-relaxed text-[#64748B]">
            100 ml daily facial cleanser crafted for gentle everyday care.
          </p>
        </div>

        {/* Lower-Right Editorial Copy */}
        <div
          ref={everydayRef}
          className="pointer-events-auto absolute right-10 bottom-12 xl:right-16 xl:bottom-14 z-20 max-w-[265px] text-left"
        >
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#103B78]">
            Everyday Care
          </p>
          <p className="mt-1.5 font-serif-display text-2xl xl:text-[28px] font-medium text-[#0D1F3C]">
            Rice Water Collection
          </p>
          <p className="mt-1.5 text-xs leading-relaxed text-[#172B42]/75">
            Discover the Univoc Pharma Rice Water skincare collection across cleansing, serum, and gel hydration.
          </p>
        </div>

        {/* Lower-Left Curved Arrow (arcing directly from centered tube) & Pill Shop Now CTA */}
        <div className="relative z-20 mt-auto w-[460px]">
          <svg
            viewBox="0 0 380 155"
            className="pointer-events-none absolute -top-28 left-28 h-40 w-80 overflow-visible"
            aria-hidden="true"
          >
            <path
              ref={arrowPathRef}
              d="M320,26 C235,-12 115,24 62,126"
              fill="none"
              stroke="#103B78"
              strokeOpacity="0.62"
              strokeWidth="1.75"
              strokeLinecap="round"
            />
            <polygon
              ref={arrowHeadRef}
              points="55,120 62,135 71,123"
              fill="#103B78"
              fillOpacity="0.75"
            />
          </svg>

          <div ref={ctaRef} className="relative inline-block pt-4 pl-1">
            <Link
              to="/shop"
              className="group inline-flex items-center gap-3 rounded-full border border-[#103B78]/20 bg-[#0D1F3C] px-8 py-3.5 text-sm font-medium tracking-wide text-white shadow-[0_10px_24px_rgba(13,31,60,0.16)] transition-all duration-300 hover:bg-[#103B78] hover:shadow-[0_14px_28px_rgba(16,59,120,0.22)]"
            >
              <span>Shop Now</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </div>

      {/* Mobile & Tablet Redesigned Composition (< 1024px) */}
      <div className="relative z-10 mx-auto flex flex-col items-center px-5 pt-8 pb-12 text-center lg:hidden">
        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#103B78]">
          Rice Water &amp; Niacinamide
        </p>
        <h1 className="hero-headline mt-2">
          CARE FOR
          <br />
          YOUR SKIN.
        </h1>
        <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#172B42]/80">
          Discover everyday skincare with the Univoc Pharma collection.
        </p>

        {/* Central Hero Product */}
        <Link
          to="/product/rice-water-niacinamide-face-wash"
          className="group relative my-6 flex flex-col items-center"
        >
          <img
            src={HERO_PRODUCT_CUTOUT}
            alt="Univoc Pharma Rice Water and Niacinamide Face Wash 100 ml"
            className="h-64 sm:h-84 w-auto object-contain -rotate-[8deg] drop-shadow-[0_22px_30px_rgba(13,31,60,0.18)] transition-transform duration-300 group-hover:scale-105 group-hover:-translate-y-1"
            loading="eager"
          />
          <div className="mt-1 h-3 w-32 rounded-full bg-[#0D1F3C]/15 blur-sm" aria-hidden="true" />
        </Link>

        {/* Supporting Info Pills */}
        <div className="mb-7 grid w-full max-w-md grid-cols-1 min-[360px]:grid-cols-2 gap-2.5 sm:gap-3 text-left">
          <div className="rounded-xl border border-[#E2E8F0] bg-white/80 p-3 sm:p-3.5 backdrop-blur-xs">
            <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#C5A047]">
              Ingredient Spotlight
            </p>
            <p className="mt-1 font-serif-display text-base sm:text-lg font-medium text-[#0D1F3C]">
              Rice Water &amp; Niacinamide
            </p>
          </div>
          <div className="rounded-xl border border-[#E2E8F0] bg-white/80 p-3 sm:p-3.5 backdrop-blur-xs">
            <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#103B78]">
              Everyday Care
            </p>
            <p className="mt-1 font-serif-display text-base sm:text-lg font-medium text-[#0D1F3C]">
              100 ml Face Wash
            </p>
          </div>
        </div>

        <Link
          to="/shop"
          className="inline-flex items-center gap-2.5 rounded-full border border-[#103B78]/20 bg-[#0D1F3C] px-8 py-3.5 text-sm font-medium text-white shadow-md transition hover:bg-[#103B78]"
        >
          <span>Shop Now</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </section>
  )
}
