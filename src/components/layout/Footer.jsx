import { Link } from 'react-router-dom'
import logoImg from '../../assets/logo/univoc-logo-transparent.png'

export default function Footer() {
  return (
    <footer className="bg-[#0D1F3C] text-white">
      <div className="mx-auto max-w-[1380px] px-5 py-14 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand Column with original logo on a clean light badge */}
          <div className="md:col-span-4 space-y-5">
            <Link
              to="/"
              className="inline-block rounded-xl bg-white px-4 py-2.5 shadow-sm"
              aria-label="Univoc Pharma Home"
            >
              <img
                src={logoImg}
                alt="Univoc Pharma"
                className="h-9 w-auto object-contain"
              />
            </Link>
            <p className="max-w-xs text-sm leading-relaxed text-[#B8D8F3]/85">
              Skincare, personal care, and wellness formulations presented in a client demonstration storefront prototype.
            </p>
          </div>

          {/* Shop Links */}
          <div className="md:col-span-2 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#C5A047]">
              Shop
            </h3>
            <ul className="space-y-2 text-sm text-white/80">
              <li>
                <Link to="/shop" className="hover:text-white transition">
                  Shop All
                </Link>
              </li>
              <li>
                <Link to="/shop?category=face-care" className="hover:text-white transition">
                  Face Care
                </Link>
              </li>
              <li>
                <Link to="/shop?category=body-care" className="hover:text-white transition">
                  Body Care
                </Link>
              </li>
              <li>
                <Link to="/shop?category=wellness" className="hover:text-white transition">
                  Wellness
                </Link>
              </li>
            </ul>
          </div>

          {/* Company Links */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#C5A047]">
              Company &amp; Account
            </h3>
            <ul className="space-y-2 text-sm text-white/80">
              <li>
                <Link to="/about" className="hover:text-white transition">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/business-plan" className="hover:text-white transition">
                  Business Plan
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white transition">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link to="/account" className="hover:text-white transition">
                  My Account
                </Link>
              </li>
              <li>
                <Link to="/account?tab=orders" className="hover:text-white transition">
                  Track Order (Demo)
                </Link>
              </li>
            </ul>
          </div>

          {/* Draft Policy Links */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#C5A047]">
              Policies (Draft)
            </h3>
            <ul className="space-y-2 text-sm text-white/80">
              <li>
                <Link to="/policy/privacy" className="hover:text-white transition">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/policy/terms" className="hover:text-white transition">
                  Terms and Conditions
                </Link>
              </li>
              <li>
                <Link to="/policy/shipping-returns" className="hover:text-white transition">
                  Shipping and Returns
                </Link>
              </li>
            </ul>
            <p className="pt-1 text-xs text-white/55">
              Policy documents are draft placeholders pending official company approval.
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-white/15 pt-6 text-xs text-white/60 sm:flex-row sm:items-center">
          <p>Univoc Pharma • Skincare, Personal Care &amp; Wellness</p>
          <p>
            Designed and Maintained by{' '}
            <a
              href="https://www.thinkbuild.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-[#C5A047] underline decoration-[#C5A047]/50 underline-offset-4 transition hover:text-white hover:decoration-white"
            >
              ThinkBuild
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
