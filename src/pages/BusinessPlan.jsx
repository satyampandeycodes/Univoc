import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronDown,
  Info,
  Sparkles,
} from 'lucide-react'
import logoImg from '../assets/logo/univoc-logo-transparent.png'
import {
  BUSINESS_PLAN_OVERVIEW,
  JOINING_PACKAGES,
  INCOME_STREAMS_GLANCE,
  DIRECT_MATCHING_SPONSOR,
  SALARY_BONUS,
  TEAM_LEVEL_BONUS_LEFT,
  TEAM_LEVEL_BONUS_RIGHT,
  TEAM_INCOME_LADDER_LEFT,
  TEAM_INCOME_LADDER_RIGHT,
  RANK_REWARDS,
  BV_MILESTONES,
  ROYALTY_CAR_SUPPORT,
  INCOME_SUMMARY_TABLE,
  IMPORTANT_NOTES,
} from '../data/businessPlan'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

const PACKAGE_HIGHLIGHTS = {
  Starter: {
    tag: 'Entry Tier',
    features: [
      '1,000 BV joining base',
      '10% Direct & 15% Matching',
      'Counts toward Team & Rank PV',
    ],
    summary:
      'Designed as an accessible entry point with a 1,000 BV base, establishing eligibility for Direct (10%), Matching (15%), and progressive team milestones.',
  },
  Growth: {
    tag: 'Balanced Entry',
    features: [
      '2,500 BV joining base',
      '10% Direct & 15% Matching',
      'Stronger initial team matching',
    ],
    summary:
      'Positions partners with a 2,500 BV starting base, offering balanced initial volume across Direct, Matching, and monthly Team Level structures.',
  },
  Premium: {
    tag: 'Top BV Tier',
    features: [
      '5,000 BV top joining base',
      '10% Direct & 15% Matching',
      'Accelerated rank & BV progress',
    ],
    summary:
      'Provides the highest 5,000 BV joining base across the standard packages, supporting accelerated qualification across ranks and long-term milestones.',
  },
  'Education Package': {
    tag: 'Confirmed Price',
    features: [
      '3,000 BV business volume',
      'Learning program entry',
      'Confirmed ₹12,500 pricing',
    ],
    summary:
      'Combines entry into the learning program with 3,000 BV credited toward your business volume to help unlock subsequent bonus stages.',
  },
}

const REFERENCE_TABS = [
  { id: 'all', label: 'All Sections' },
  { id: 'bonuses', label: 'Bonus Structure' },
  { id: 'ladders', label: 'Team & Income Ladders' },
  { id: 'ranks', label: 'Ranks, Milestones & Royalty' },
  { id: 'summary', label: 'Summary & Notes' },
]

export default function BusinessPlan() {
  useDocumentTitle(
    'Business Plan | Univoc Pharma',
    'Informational overview of the Univoc Pharma membership packages and business plan documentation.'
  )

  const [selectedPkgName, setSelectedPkgName] = useState(JOINING_PACKAGES[1]?.name || 'Growth')
  const [showInternalPreview, setShowInternalPreview] = useState(true)
  const [activeRefTab, setActiveRefTab] = useState('all')

  const selectedPkg =
    JOINING_PACKAGES.find((p) => p.name === selectedPkgName) || JOINING_PACKAGES[0]
  const selectedMeta = PACKAGE_HIGHLIGHTS[selectedPkg.name] || {
    tag: 'Plan Option',
    features: [`${selectedPkg.bv} joining base`, selectedPkg.subtitle],
    summary: selectedPkg.note || selectedPkg.subtitle,
  }

  const showSection = (tabId) => activeRefTab === 'all' || activeRefTab === tabId

  const handleJumpToReference = () => {
    setShowInternalPreview(true)
    const el = document.getElementById('business-plan-reference')
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <main className="min-h-screen bg-[#FAF7F2] pb-20">
      {/* Architectural Navy & Gold Hero Header with Subtle Micro-Grid Texture */}
      <section className="relative overflow-hidden border-b-2 border-[#C5A047]/80 bg-[#0D1F3C] text-white">
        <div
          className="pointer-events-none absolute inset-0 opacity-60"
          aria-hidden="true"
          style={{
            backgroundImage:
              'radial-gradient(rgba(184, 216, 243, 0.16) 1px, transparent 1px)',
            backgroundSize: '28px 28px',
          }}
        />
        <div
          className="pointer-events-none absolute -top-28 right-[-8%] h-[360px] w-[480px] rounded-full blur-3xl"
          aria-hidden="true"
          style={{
            background:
              'radial-gradient(circle, rgba(90, 166, 232, 0.2) 0%, rgba(13, 31, 60, 0) 70%)',
          }}
        />

        <div className="relative z-10 mx-auto max-w-[1280px] px-4 py-10 sm:px-8 sm:py-12 lg:py-14">
          <div className="flex flex-col items-start justify-between gap-7 lg:flex-row lg:items-center">
            <div className="space-y-3">
              <div className="inline-block rounded-xl bg-white px-3.5 py-2 shadow-xs">
                <img
                  src={logoImg}
                  alt="Univoc Pharma"
                  className="h-7 sm:h-8 w-auto object-contain"
                />
              </div>
              <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.2em] text-[#C5A047]">
                {BUSINESS_PLAN_OVERVIEW.subtitle}
              </p>
              <h1 className="font-serif-display text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight text-white">
                {BUSINESS_PLAN_OVERVIEW.title}
              </h1>
              <p className="text-sm text-[#B8D8F3]">
                {BUSINESS_PLAN_OVERVIEW.presentedFor}
              </p>
            </div>

            {/* 4 Key Plan Highlights */}
            <div className="grid w-full max-w-xl grid-cols-1 gap-2.5 sm:grid-cols-2 sm:gap-3">
              {BUSINESS_PLAN_OVERVIEW.summaryStats.map((stat) => (
                <div
                  key={stat.title}
                  className="rounded-xl border border-white/15 bg-white/8 p-3.5 backdrop-blur-xs transition-colors duration-200 hover:border-[#C5A047]/60 hover:bg-white/12"
                >
                  <p className="text-xl sm:text-2xl font-bold text-[#C5A047]">{stat.value}</p>
                  <p className="mt-0.5 text-sm font-semibold text-white">{stat.title}</p>
                  <p className="mt-0.5 text-xs leading-snug text-[#DCEEFF]/85">{stat.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-[1280px] px-4 pt-8 sm:px-8 sm:pt-10 space-y-8 sm:space-y-10">
        {/* Compact Interactive Joining Packages Section */}
        <section
          aria-label="Joining Packages"
          className="relative overflow-hidden rounded-2xl sm:rounded-3xl border border-[#E2E8F0] bg-gradient-to-b from-white via-[#F6F9FD] to-[#FAF7F2] p-4 sm:p-6 lg:p-7 shadow-[0_12px_34px_rgba(13,31,60,0.04)]"
        >
          {/* Subtle non-distracting architectural dot texture */}
          <div
            className="pointer-events-none absolute inset-0 opacity-70"
            aria-hidden="true"
            style={{
              backgroundImage:
                'radial-gradient(rgba(16, 59, 120, 0.08) 1px, transparent 1px)',
              backgroundSize: '20px 20px',
            }}
          />

          <div className="relative z-10">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
              <div className="border-l-4 border-[#C5A047] pl-3.5 sm:pl-4">
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#103B78]">
                  Membership Tiers
                </p>
                <h2 className="section-heading mt-0.5">Joining Packages</h2>
                <p className="mt-1 max-w-2xl text-xs sm:text-sm text-[#64748B]">
                  Select a package to inspect its Business Volume (BV) base, key highlights, and pricing status.
                </p>
              </div>

              <span className="inline-flex self-start sm:self-auto items-center gap-1.5 rounded-full border border-[#B8D8F3] bg-white px-3 py-1 text-[11px] font-medium text-[#103B78]">
                <Sparkles className="h-3.5 w-3.5 text-[#C5A047]" />
                <span>Interactive Plan Preview</span>
              </span>
            </div>

            {/* 4 Compact Crisp Package Cards */}
            <div className="mt-5 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
              {JOINING_PACKAGES.map((pkg) => {
                const isSelected = selectedPkg.name === pkg.name
                const meta = PACKAGE_HIGHLIGHTS[pkg.name] || {
                  tag: 'Plan Tier',
                  features: [pkg.subtitle],
                }

                return (
                  <div
                    key={pkg.name}
                    role="button"
                    tabIndex={0}
                    aria-pressed={isSelected}
                    onClick={() => setSelectedPkgName(pkg.name)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault()
                        setSelectedPkgName(pkg.name)
                      }
                    }}
                    className={`group relative flex cursor-pointer flex-col justify-between overflow-hidden rounded-xl border bg-white text-left transition-all duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#103B78] ${
                      isSelected
                        ? 'border-[#0D1F3C] ring-2 ring-[#103B78]/20 shadow-[0_12px_28px_rgba(13,31,60,0.09)]'
                        : 'border-[#E2E8F0] hover:border-[#103B78]/60 hover:shadow-[0_8px_22px_rgba(13,31,60,0.06)]'
                    }`}
                  >
                    {/* Slim Top Accent */}
                    <div
                      className={`h-1 w-full transition-colors duration-200 ${
                        isSelected
                          ? 'bg-gradient-to-r from-[#0D1F3C] via-[#103B78] to-[#C5A047]'
                          : 'bg-[#DCEEFF] group-hover:bg-[#B8D8F3]'
                      }`}
                    />

                    <div className="flex flex-1 flex-col justify-between p-4">
                      <div>
                        {/* Header Row */}
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#103B78]">
                            {pkg.label}
                          </span>
                          <span
                            className={`rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider transition-colors ${
                              isSelected
                                ? 'bg-[#0D1F3C] text-white'
                                : pkg.priceConfirmed
                                  ? 'border border-[#C5A047]/50 bg-[#FDF9EE] text-[#9A7A2E]'
                                  : 'border border-[#E2E8F0] bg-[#FAF7F2] text-[#64748B]'
                            }`}
                          >
                            {isSelected ? 'Selected' : meta.tag}
                          </span>
                        </div>

                        <h3 className="mt-2 font-serif-display text-xl font-medium leading-snug text-[#0D1F3C]">
                          {pkg.name}
                        </h3>

                        <div className="mt-1 flex items-baseline justify-between gap-2">
                          <span className="text-2xl font-bold tracking-tight text-[#0D1F3C]">
                            {pkg.bv}
                          </span>
                          <span className="text-[11px] text-[#64748B] truncate">{pkg.subtitle}</span>
                        </div>

                        {/* Compact Feature Checklist */}
                        <ul className="mt-3 space-y-1.5 border-t border-[#E2E8F0]/80 pt-3">
                          {meta.features.map((feat) => (
                            <li
                              key={feat}
                              className="flex items-center gap-2 text-[11.5px] leading-snug text-[#172B42]"
                            >
                              <span
                                className={`flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-full transition-colors ${
                                  isSelected
                                    ? 'bg-[#DCEEFF] text-[#0D1F3C]'
                                    : 'bg-[#FAF7F2] text-[#103B78]'
                                }`}
                              >
                                <Check className="h-2.5 w-2.5 stroke-[2.5]" />
                              </span>
                              <span className="truncate">{feat}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="mt-3.5 space-y-2.5">
                        <div className="rounded-lg border border-[#E2E8F0] bg-[#FAF7F2]/80 px-3 py-2">
                          <p className="text-[10px] font-semibold uppercase tracking-wider text-[#64748B]">
                            Package Price
                          </p>
                          <p
                            className={`mt-0.5 text-xs font-semibold ${
                              pkg.priceConfirmed ? 'text-[#0D1F3C]' : 'text-[#9A7A2E]'
                            }`}
                          >
                            {pkg.price}
                          </p>
                        </div>

                        <div
                          className={`flex w-full items-center justify-center gap-1.5 rounded-full py-2 text-[11px] font-semibold uppercase tracking-wider transition-colors ${
                            isSelected
                              ? 'bg-[#0D1F3C] text-white'
                              : 'border border-[#E2E8F0] bg-white text-[#0D1F3C] group-hover:border-[#0D1F3C] group-hover:bg-[#FAF7F2]'
                          }`}
                        >
                          {isSelected ? (
                            <>
                              <CheckCircle2 className="h-3.5 w-3.5 text-[#C5A047]" />
                              <span>Selected Plan</span>
                            </>
                          ) : (
                            <span>Select Plan</span>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>

            {/* Compact Selected Package Detail Bar */}
            <div className="mt-4 rounded-xl border border-[#B8D8F3] bg-white p-4 sm:p-5 shadow-xs transition-all duration-200">
              <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
                <div className="space-y-1 max-w-2xl">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-[#DCEEFF] px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#103B78]">
                      Selected Overview
                    </span>
                    <span className="text-xs font-semibold text-[#9A7A2E]">
                      {selectedPkg.bv} • {selectedPkg.price}
                    </span>
                  </div>
                  <h3 className="font-serif-display text-xl sm:text-2xl font-medium text-[#0D1F3C]">
                    {selectedPkg.name}
                  </h3>
                  <p className="text-xs leading-relaxed text-[#64748B]">
                    {selectedMeta.summary}
                  </p>
                </div>

                <div className="flex flex-col gap-2 sm:flex-row sm:items-center shrink-0">
                  <button
                    type="button"
                    onClick={handleJumpToReference}
                    className="w-full sm:w-auto rounded-full border border-[#E2E8F0] bg-[#FAF7F2] px-4 py-2 text-[11px] font-semibold uppercase tracking-wider text-[#0D1F3C] transition hover:border-[#103B78] hover:bg-white"
                  >
                    Explore Bonus Tables
                  </button>
                  <Link
                    to="/contact"
                    className="inline-flex w-full sm:w-auto items-center justify-center gap-1.5 rounded-full bg-[#0D1F3C] px-5 py-2 text-[11px] font-semibold uppercase tracking-wider text-white transition hover:bg-[#103B78]"
                  >
                    <span>Inquire About {selectedPkg.name}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Internal Prototype Review Reference Section with Interactive Tabs */}
        <section
          id="business-plan-reference"
          className="rounded-2xl sm:rounded-3xl border border-[#E2E8F0] bg-white p-4 sm:p-6 lg:p-8 shadow-xs"
        >
          <div className="flex flex-col justify-between gap-4 border-b border-[#E2E8F0] pb-6 sm:flex-row sm:items-center">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#DCEEFF] px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#103B78]">
                <Info className="h-3.5 w-3.5" />
                Internal Prototype Review (Non-Transactional)
              </span>
              <h2 className="section-heading mt-2">
                Full Document Reference Sections
              </h2>
              <p className="mt-1 text-xs text-[#64748B]">
                Browse the remaining sections from the supplied Business Plan PDF by category or view all at once.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setShowInternalPreview((s) => !s)}
              className="inline-flex items-center gap-2 self-start rounded-full border border-[#0D1F3C] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#0D1F3C] transition hover:bg-[#0D1F3C] hover:text-white"
            >
              <span>{showInternalPreview ? 'Collapse Preview' : 'Expand Preview'}</span>
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-200 ${
                  showInternalPreview ? 'rotate-180' : ''
                }`}
              />
            </button>
          </div>

          {showInternalPreview && (
            <div className="mt-6 space-y-10">
              {/* Interactive Section Tabs */}
              <div
                className="flex flex-wrap gap-1.5 sm:gap-2 border-b border-[#E2E8F0] pb-4"
                role="tablist"
                aria-label="Business Plan reference categories"
              >
                {REFERENCE_TABS.map((tab) => {
                  const isActive = activeRefTab === tab.id
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveRefTab(tab.id)}
                      className={`rounded-full border px-3 py-1.5 sm:px-4 sm:py-2 text-[11px] sm:text-xs font-semibold transition-all duration-200 ${
                        isActive
                          ? 'border-[#0D1F3C] bg-[#0D1F3C] text-white shadow-xs'
                          : 'border-[#E2E8F0] bg-[#FAF7F2]/70 text-[#172B42] hover:border-[#103B78]/50 hover:bg-white'
                      }`}
                    >
                      {tab.label}
                    </button>
                  )
                })}
              </div>

              {/* Bonus Structure Tab */}
              {showSection('bonuses') && (
                <div className="space-y-10">
                  {/* Income Streams at a Glance */}
                  <div>
                    <h3 className="font-serif-display text-2xl font-medium text-[#0D1F3C]">
                      Income Streams at a Glance
                    </h3>
                    <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                      {INCOME_STREAMS_GLANCE.map((stream) => (
                        <div
                          key={stream.title}
                          className="rounded-xl border border-[#E2E8F0] bg-[#FAF7F2]/70 p-4 transition hover:border-[#B8D8F3] hover:bg-white hover:shadow-xs"
                        >
                          <p className="text-xl sm:text-2xl font-bold text-[#0D1F3C]">{stream.figure}</p>
                          <p className="mt-0.5 text-sm font-semibold text-[#103B78]">
                            {stream.title}
                          </p>
                          <p className="mt-0.5 text-xs text-[#64748B]">{stream.description}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Direct, Matching & Sponsor Bonus */}
                  <div>
                    <h3 className="font-serif-display text-2xl font-medium text-[#0D1F3C]">
                      Direct, Matching &amp; Sponsor Matching Bonus
                    </h3>
                    <p className="mt-1 text-xs text-[#64748B]">
                      Static structural illustration of Left and Right team sides from Slide 5.
                    </p>

                    <div className="mt-4 rounded-2xl border border-[#E2E8F0] bg-[#FAF7F2] p-4 sm:p-6">
                      <div className="mx-auto max-w-md flex flex-col items-center">
                        <div className="rounded-xl bg-[#0D1F3C] px-8 sm:px-10 py-2.5 text-xs sm:text-sm font-bold tracking-wider text-white shadow-sm">
                          YOU
                        </div>
                        <svg
                          viewBox="0 0 260 54"
                          className="h-10 w-full max-w-[240px]"
                          aria-hidden="true"
                        >
                          <line
                            x1="130"
                            y1="0"
                            x2="45"
                            y2="52"
                            stroke="#C5A047"
                            strokeWidth="2.5"
                          />
                          <line
                            x1="130"
                            y1="0"
                            x2="215"
                            y2="52"
                            stroke="#C5A047"
                            strokeWidth="2.5"
                          />
                        </svg>
                        <div className="grid w-full grid-cols-2 gap-4 text-center">
                          <div className="rounded-xl border border-[#B8D8F3] bg-white px-4 py-3 text-xs font-semibold text-[#0D1F3C]">
                            Left Member
                          </div>
                          <div className="rounded-xl border border-[#B8D8F3] bg-white px-4 py-3 text-xs font-semibold text-[#0D1F3C]">
                            Right Member
                          </div>
                        </div>
                        <p className="mt-4 text-xs font-semibold text-[#9A7A2E]">
                          Direct 10% • Matching 15%
                        </p>
                      </div>
                    </div>

                    <div className="mt-5 overflow-x-auto rounded-xl border border-[#E2E8F0]">
                      <table className="w-full text-left text-sm">
                        <thead className="bg-[#0D1F3C] text-white">
                          <tr>
                            <th className="px-4 py-3 font-semibold">Bonus</th>
                            <th className="px-4 py-3 font-semibold">Rate</th>
                            <th className="px-4 py-3 font-semibold">How it works</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[#E2E8F0]">
                          {DIRECT_MATCHING_SPONSOR.map((row) => (
                            <tr key={row.bonus} className="bg-white transition-colors hover:bg-[#F4F9FF]/60">
                              <td className="px-4 py-3 font-medium text-[#0D1F3C]">{row.bonus}</td>
                              <td className="px-4 py-3 font-semibold text-[#103B78]">{row.rate}</td>
                              <td className="px-4 py-3 text-[#64748B]">{row.howItWorks}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>

                  {/* Salary Bonus */}
                  <div className="rounded-2xl border border-[#E2E8F0] bg-[#FAF7F2] p-6">
                    <h3 className="font-serif-display text-2xl font-medium text-[#0D1F3C]">
                      Salary Bonus
                    </h3>
                    <p className="mt-2 text-lg font-bold text-[#103B78]">
                      {SALARY_BONUS.headline}
                    </p>
                    <p className="mt-1 text-xs text-[#64748B]">{SALARY_BONUS.caption}</p>
                    <ul className="mt-4 space-y-2 text-sm text-[#172B42]">
                      {SALARY_BONUS.points.map((pt, i) => (
                        <li key={pt} className="flex items-center gap-2.5">
                          <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#C5A047] text-[11px] font-bold text-white">
                            {i + 1}
                          </span>
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}

              {/* Team & Income Ladders Tab */}
              {showSection('ladders') && (
                <div className="space-y-10">
                  {/* Team Level Bonus (Monthly) */}
                  <div>
                    <h3 className="font-serif-display text-2xl font-medium text-[#0D1F3C]">
                      Team Level Bonus (Monthly)
                    </h3>
                    <p className="mt-1 text-xs text-[#64748B]">
                      Bonus is paid monthly on the team pairs shown. Figures per company policy.
                    </p>
                    <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
                      {[TEAM_LEVEL_BONUS_LEFT, TEAM_LEVEL_BONUS_RIGHT].map((rows, idx) => (
                        <div
                          key={idx}
                          className="overflow-x-auto rounded-xl border border-[#E2E8F0]"
                        >
                          <table className="w-full text-left text-sm">
                            <thead className="bg-[#0D1F3C] text-white">
                              <tr>
                                <th className="px-4 py-2.5 font-semibold">Team Pairs (L + R)</th>
                                <th className="px-4 py-2.5 font-semibold">Bonus / Month</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-[#E2E8F0] bg-white">
                              {rows.map((r) => (
                                <tr key={r.pairs} className="transition-colors hover:bg-[#F4F9FF]/60">
                                  <td className="px-4 py-2.5 text-[#172B42]">{r.pairs}</td>
                                  <td className="px-4 py-2.5 font-semibold text-[#0D1F3C]">
                                    {r.bonus}
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Team Income Ladder */}
                  <div>
                    <h3 className="font-serif-display text-2xl font-medium text-[#0D1F3C]">
                      Team Income Ladder
                    </h3>
                    <p className="mt-1 text-xs text-[#64748B]">
                      Income at each stage of balanced left and right growth.
                    </p>
                    <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
                      {[TEAM_INCOME_LADDER_LEFT, TEAM_INCOME_LADDER_RIGHT].map((rows, idx) => (
                        <div
                          key={idx}
                          className="overflow-x-auto rounded-xl border border-[#E2E8F0]"
                        >
                          <table className="w-full text-left text-sm">
                            <thead className="bg-[#0D1F3C] text-white">
                              <tr>
                                <th className="px-4 py-2.5 font-semibold">Left + Right</th>
                                <th className="px-4 py-2.5 font-semibold">Income</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-[#E2E8F0] bg-white">
                              {rows.map((r) => (
                                <tr key={r.sides} className="transition-colors hover:bg-[#F4F9FF]/60">
                                  <td className="px-4 py-2.5 text-[#172B42]">{r.sides}</td>
                                  <td className="px-4 py-2.5 font-semibold text-[#0D1F3C]">
                                    {r.income}
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Ranks, Milestones & Royalty Tab */}
              {showSection('ranks') && (
                <div className="space-y-10">
                  {/* Rank & Rewards */}
                  <div>
                    <h3 className="font-serif-display text-2xl font-medium text-[#0D1F3C]">
                      Rank &amp; Rewards
                    </h3>
                    <p className="mt-1 text-xs text-[#64748B]">
                      Qualify on Personal Volume (PV) for cash rewards and tours.
                    </p>
                    <div className="mt-4 overflow-x-auto rounded-xl border border-[#E2E8F0]">
                      <table className="w-full text-left text-sm">
                        <thead className="bg-[#0D1F3C] text-white">
                          <tr>
                            <th className="px-4 py-3 font-semibold">Rank</th>
                            <th className="px-4 py-3 font-semibold">PV (Left + Right)</th>
                            <th className="px-4 py-3 font-semibold">Cash Reward</th>
                            <th className="px-4 py-3 font-semibold">Tour Reward</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[#E2E8F0] bg-white">
                          {RANK_REWARDS.map((r) => (
                            <tr key={r.rank} className="transition-colors hover:bg-[#F4F9FF]/60">
                              <td className="px-4 py-2.5 font-semibold text-[#0D1F3C]">{r.rank}</td>
                              <td className="px-4 py-2.5 text-[#172B42]">{r.pv}</td>
                              <td className="px-4 py-2.5 font-semibold text-[#103B78]">{r.cash}</td>
                              <td className="px-4 py-2.5 font-medium text-[#9A7A2E]">{r.tour}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>

                  {/* Business Volume Milestones */}
                  <div>
                    <h3 className="font-serif-display text-2xl font-medium text-[#0D1F3C]">
                      Business Volume Milestones
                    </h3>
                    <p className="mt-1 text-xs text-[#64748B]">
                      Business volume is counted separately for each side (left and right). Reward is credited as per company policy.
                    </p>
                    <div className="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-4">
                      {BV_MILESTONES.map((m) => (
                        <div
                          key={m.label}
                          className="rounded-xl border border-[#E2E8F0] border-t-3 border-t-[#C5A047] bg-white p-3.5 sm:p-4 text-center transition hover:shadow-sm"
                        >
                          <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#C5A047]">
                            {m.label}
                          </p>
                          <p className="mt-1.5 text-base sm:text-lg font-bold text-[#0D1F3C]">{m.target}</p>
                          <p className="text-[11px] text-[#64748B]">Left + Right</p>
                          <div className="mx-auto my-2 h-0.5 w-8 bg-[#C5A047]" />
                          <p className="text-base sm:text-lg font-bold text-[#103B78]">{m.reward}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Royalty & Car Support */}
                  <div>
                    <h3 className="font-serif-display text-2xl font-medium text-[#0D1F3C]">
                      Royalty &amp; Car Support
                    </h3>
                    <p className="mt-1 text-xs text-[#64748B]">
                      Monthly royalty for 60 months, with car down-payment support on qualifying ranks.
                    </p>
                    <div className="mt-4 grid grid-cols-1 gap-3.5 sm:grid-cols-3">
                      {ROYALTY_CAR_SUPPORT.map((item) => (
                        <div
                          key={item.qualifyOn}
                          className="overflow-hidden rounded-xl border border-[#E2E8F0] bg-white text-center transition hover:border-[#B8D8F3] hover:shadow-sm"
                        >
                          <div className="bg-[#0D1F3C] py-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#C5A047]">
                            Qualify On
                          </div>
                          <div className="p-4 space-y-1.5">
                            <p className="text-xs sm:text-sm font-bold text-[#0D1F3C]">{item.qualifyOn}</p>
                            <p className="text-xl sm:text-2xl font-bold text-[#0D1F3C]">{item.carDp}</p>
                            <p className="text-[11px] text-[#64748B]">DP for car</p>
                            <div className="mx-auto my-1.5 h-0.5 w-8 bg-[#C5A047]" />
                            <p className="text-[11px] text-[#64748B]">Plus royalty</p>
                            <p className="text-base sm:text-lg font-bold text-[#9A7A2E]">{item.royalty}</p>
                            <p className="text-[11px] text-[#64748B]">{item.duration}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Summary & Notes Tab */}
              {showSection('summary') && (
                <div className="space-y-10">
                  {/* Income Summary */}
                  <div>
                    <h3 className="font-serif-display text-2xl font-medium text-[#0D1F3C]">
                      Income Summary
                    </h3>
                    <div className="mt-4 overflow-x-auto rounded-xl border border-[#E2E8F0]">
                      <table className="w-full text-left text-sm">
                        <thead className="bg-[#0D1F3C] text-white">
                          <tr>
                            <th className="px-4 py-3 font-semibold">Income Stream</th>
                            <th className="px-4 py-3 font-semibold">Trigger</th>
                            <th className="px-4 py-3 font-semibold">Amount</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[#E2E8F0] bg-white">
                          {INCOME_SUMMARY_TABLE.map((row) => (
                            <tr key={row.stream} className="transition-colors hover:bg-[#F4F9FF]/60">
                              <td className="px-4 py-2.5 font-medium text-[#0D1F3C]">
                                {row.stream}
                              </td>
                              <td className="px-4 py-2.5 text-[#64748B]">{row.trigger}</td>
                              <td className="px-4 py-2.5 font-semibold text-[#103B78]">
                                {row.amount}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>

                  {/* Important Notes */}
                  <div className="rounded-2xl border border-[#E2E8F0] bg-[#FAF7F2] p-6">
                    <h3 className="font-serif-display text-2xl font-medium text-[#0D1F3C]">
                      Important Notes
                    </h3>
                    <ol className="mt-4 space-y-2.5 text-sm text-[#172B42]">
                      {IMPORTANT_NOTES.map((note, idx) => (
                        <li key={note} className="flex items-start gap-3">
                          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[#C5A047]/20 text-xs font-bold text-[#9A7A2E]">
                            {idx + 1}
                          </span>
                          <span>{note}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                </div>
              )}
            </div>
          )}
        </section>
      </div>
    </main>
  )
}
