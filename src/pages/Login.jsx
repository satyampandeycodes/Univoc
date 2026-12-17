import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Eye, EyeOff, UserCheck } from 'lucide-react'
import { useStore } from '../context/StoreContext'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

export default function Login() {
  useDocumentTitle('Sign In (Demo) | Univoc Pharma')
  const { loginDemoUser } = useStore()
  const navigate = useNavigate()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [forgotNotice, setForgotNotice] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!email.trim() || !email.includes('@') || password.length < 4) {
      setError('Enter a valid email format and at least 4 characters for this demo UI.')
      return
    }
    setError('')
    // Passwords are never stored in state or LocalStorage
    loginDemoUser({ name: email.split('@')[0], email: email.trim() })
    navigate('/account')
  }

  const handleContinueDemo = () => {
    loginDemoUser({ name: 'Aarav Mehta (Demo)', email: 'demo.customer@example.com' })
    navigate('/account')
  }

  return (
    <main className="min-h-[82vh] bg-[#FAF7F2] py-14 px-5 flex items-center justify-center">
      <div className="w-full max-w-md rounded-2xl border border-[#E2E8F0] bg-white p-7 sm:p-9 shadow-xs">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C5A047]">
          Account Prototype
        </p>
        <h1 className="section-heading mt-1">Sign In</h1>
        <p className="mt-1.5 text-xs text-[#64748B]">
          Frontend demonstration UI. Passwords are never persisted or transmitted to a server.
        </p>

        <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
          <div>
            <label htmlFor="login-email" className="text-xs font-semibold text-[#0D1F3C]">
              Email Address
            </label>
            <input
              id="login-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@example.com"
              className="mt-1 w-full rounded-xl border border-[#E2E8F0] bg-[#FAF7F2]/50 px-3.5 py-2.5 text-sm focus:border-[#103B78] focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <div className="flex items-center justify-between">
              <label htmlFor="login-password" className="text-xs font-semibold text-[#0D1F3C]">
                Password
              </label>
              <button
                type="button"
                onClick={() => setForgotNotice(true)}
                className="text-xs font-medium text-[#103B78] hover:underline"
              >
                Forgot password?
              </button>
            </div>
            <div className="relative mt-1">
              <input
                id="login-password"
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter demo password"
                className="w-full rounded-xl border border-[#E2E8F0] bg-[#FAF7F2]/50 px-3.5 py-2.5 pr-10 text-sm focus:border-[#103B78] focus:bg-white focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setShowPassword((s) => !s)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#64748B] hover:text-[#0D1F3C]"
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>

          {forgotNotice && (
            <div className="rounded-xl border border-[#B8D8F3] bg-[#F4F9FF] p-3 text-xs text-[#103B78]">
              Password recovery requires backend email verification. Use “Continue as Demo Customer” below to preview the account dashboard.
            </div>
          )}

          {error && <p className="text-xs text-red-600">{error}</p>}

          <button
            type="submit"
            className="w-full rounded-full bg-[#0D1F3C] py-3 text-sm font-medium text-white transition hover:bg-[#103B78]"
          >
            Sign In (Demo)
          </button>
        </form>

        <div className="my-5 flex items-center gap-3 text-xs text-[#64748B]">
          <span className="h-px flex-1 bg-[#E2E8F0]" />
          <span>or</span>
          <span className="h-px flex-1 bg-[#E2E8F0]" />
        </div>

        <button
          type="button"
          onClick={handleContinueDemo}
          className="flex w-full items-center justify-center gap-2 rounded-full border border-[#0D1F3C] bg-[#FAF7F2] py-2.5 text-sm font-medium text-[#0D1F3C] transition hover:bg-[#DCEEFF]/40"
        >
          <UserCheck className="h-4 w-4" />
          <span>Continue as Demo Customer</span>
        </button>

        <p className="mt-6 text-center text-xs text-[#64748B]">
          New to the prototype?{' '}
          <Link to="/register" className="font-semibold text-[#103B78] hover:underline">
            Preview Registration
          </Link>
        </p>
      </div>
    </main>
  )
}
