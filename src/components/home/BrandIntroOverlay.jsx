import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import logoImg from '../../assets/logo/univoc-logo-transparent.png'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'

export default function BrandIntroOverlay({ onComplete, onRevealHero }) {
  const overlayRef = useRef(null)
  const backdropRef = useRef(null)
  const logoMaskInnerRef = useRef(null)
  const wavesRef = useRef(null)
  const reducedMotion = usePrefersReducedMotion()

  useEffect(() => {
    if (reducedMotion) {
      onRevealHero?.()
      onComplete?.()
      return
    }

    let heroSignaled = false
    const triggerHero = () => {
      if (!heroSignaled) {
        heroSignaled = true
        onRevealHero?.()
      }
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          triggerHero()
          onComplete?.()
        },
      })

      gsap.set(logoMaskInnerRef.current, { yPercent: 112 })
      gsap.set(wavesRef.current, { y: 110, opacity: 0 })

      // 1. Clean white screen pause
      tl.to({}, { duration: 0.2 })
        // 2. Centered Univoc Pharma logo rises cleanly out of overflow mask
        .to(logoMaskInnerRef.current, {
          yPercent: 0,
          duration: 0.78,
          ease: 'power3.out',
        })
        // 3. Flowing blue, ivory & champagne silk waves glide up behind the logo
        .to(
          wavesRef.current,
          {
            y: 0,
            opacity: 1,
            duration: 1.0,
            ease: 'power2.out',
          },
          '-=0.35'
        )
        // Brief poised hold
        .to({}, { duration: 0.25 })
        // 4. Reveal navbar + hero headline behind while dissolving preloader backdrop seamlessly
        .call(triggerHero)
        .to(backdropRef.current, {
          opacity: 0,
          duration: 0.45,
          ease: 'power2.out',
        })
        // 5. Simultaneously glide centered logo downward into its overflow mask (matching 2.60s-3.10s of reference video)
        .to(
          logoMaskInnerRef.current,
          {
            yPercent: 118,
            duration: 0.7,
            ease: 'power2.inOut',
          },
          '<'
        )
        .to(
          wavesRef.current,
          {
            opacity: 0,
            duration: 0.4,
            ease: 'power2.out',
          },
          '-=0.45'
        )
    }, overlayRef)

    const safetyTimer = setTimeout(() => {
      triggerHero()
      onComplete?.()
    }, 4500)

    return () => {
      clearTimeout(safetyTimer)
      ctx.revert()
    }
  }, [onComplete, onRevealHero, reducedMotion])

  return (
    <div
      ref={overlayRef}
      className="pointer-events-none fixed inset-0 z-[100] flex items-center justify-center overflow-hidden"
      aria-label="Univoc Pharma preloader"
      role="status"
    >
      {/* White backdrop that dissolves smoothly into the Hero silk surface */}
      <div
        ref={backdropRef}
        className="pointer-events-auto absolute inset-0 bg-white"
        aria-hidden="true"
      />

      {/* Rising silk waves behind the centered logo */}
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
            <linearGradient id="preloaderWaveA" x1="0%" y1="30%" x2="100%" y2="85%">
              <stop offset="0%" stopColor="#9EC9EE" stopOpacity="0.58" />
              <stop offset="45%" stopColor="#DCEEFF" stopOpacity="0.72" />
              <stop offset="100%" stopColor="#F5EBDC" stopOpacity="0.65" />
            </linearGradient>
            <linearGradient id="preloaderWaveB" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#72B2E4" stopOpacity="0.46" />
              <stop offset="52%" stopColor="#CFE6FA" stopOpacity="0.52" />
              <stop offset="100%" stopColor="#FAF7F2" stopOpacity="0.45" />
            </linearGradient>
          </defs>
          <path
            d="M0,340 C260,210 560,150 910,235 C1150,295 1310,210 1440,145 L1440,520 L0,520 Z"
            fill="url(#preloaderWaveA)"
          />
          <path
            d="M0,455 C240,295 540,220 870,290 C1120,342 1300,420 1440,385 L1440,520 L0,520 Z"
            fill="url(#preloaderWaveB)"
          />
        </svg>
      </div>

      {/* Centered Univoc Pharma logo inside tight vertical overflow mask */}
      <div className="relative z-10 px-6">
        <div className="overflow-hidden py-1">
          <div ref={logoMaskInnerRef} className="will-change-transform">
            <img
              src={logoImg}
              alt="Univoc Pharma"
              className="mx-auto h-auto w-64 sm:w-80 md:w-[420px] object-contain select-none"
              loading="eager"
              decoding="sync"
            />
          </div>
        </div>
      </div>

      {/* Interactive Skip button */}
      <button
        type="button"
        onClick={() => {
          onRevealHero?.()
          onComplete?.()
        }}
        className="pointer-events-auto absolute bottom-6 right-6 z-20 rounded-full border border-[#E2E8F0] bg-white/85 px-4 py-1.5 text-xs font-medium tracking-wide text-[#172B42] backdrop-blur-sm transition hover:bg-white"
      >
        Skip Intro
      </button>
    </div>
  )
}
