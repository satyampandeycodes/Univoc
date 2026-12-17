import { useState } from 'react'
import { ShieldCheck, Info, ChevronDown } from 'lucide-react'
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

export default function BusinessPlan() {
  useDocumentTitle(
    'Business Plan | Univoc Pharma',
    'Informational overview of the Univoc Pharma membership packages and business plan documentation.'
  )

  const [showInternalPreview, setShowInternalPreview] = useState(true)

  return (
    <main className="min-h-screen bg-[#FAF7F2] pb-20">
      {/* Navy & Gold Hero Header */}
      <section className="bg-[#0D1F3C] text-white border-b-4 border-[#C5A047]">
        <div className="mx-auto max-w-[1280px] px-5 py-14 sm:px-8 lg:py-18">
          <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="space-y-4">
              <div className="inline-block rounded-xl bg-white px-4 py-2">
                <img
                  src={logoImg}
                  alt="Univoc Pharma"
                  className="h-8 w-auto object-contain"
                />
              </div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C5A047]">
                {BUSINESS_PLAN_OVERVIEW.subtitle}
              </p>
              <h1 className="font-serif-display text-4xl sm:text-5xl font-medium tracking-tight text-white">
                {BUSINESS_PLAN_OVERVIEW.title}
              </h1>
              <p className="text-sm text-[#B8D8F3]">
                {BUSINESS_PLAN_OVERVIEW.presentedFor}
              </p>
            </div>

            {/* 4 Key Plan Highlights (Page 2 of PDF) */}
            <div className="grid w-full max-w-2xl grid-cols-1 gap-3.5 sm:grid-cols-2">
              {BUSINESS_PLAN_OVERVIEW.summaryStats.map((stat) => (
                <div
                  key={stat.title}
                  className="rounded-xl border border-white/15 bg-white/5 p-4 backdrop-blur-xs"
                >
                  <p className="text-2xl font-bold text-[#C5A047]">{stat.value}</p>
                  <p className="mt-1 text-sm font-semibold text-white">{stat.title}</p>
                  <p className="mt-0.5 text-xs text-[#DCEEFF]/80">{stat.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-[1280px] px-5 pt-10 sm:px-8 space-y-12">
        {/* Prominent Compliance & Confirmation Notice */}
        <div className="flex items-start gap-3.5 rounded-2xl border border-[#C5A047]/60 bg-[#FDF9EE] p-5 text-sm text-[#172B42]">
          <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#9A7A2E]" />
          <div className="space-y-1">
            <p className="font-semibold text-[#0D1F3C]">
              Informational Reference — Subject to Company Confirmation &amp; Compliance
            </p>
            <p className="text-xs leading-relaxed text-[#64748B]">
              This page presents the supplied 15-page Univoc Pharma Business Plan document for informational and internal prototype review only. It is non-transactional: there is no automated enrollment, payment collection, bonus calculation, or wallet functionality. All figures, packages, and criteria are subject to official company confirmation, applicable compliance requirements, qualifying criteria, and approved company policies.
            </p>
          </div>
        </div>

        {/* Joining Packages (Page 3 & Page 12 of PDF) */}
        <section>
          <div className="border-l-4 border-[#C5A047] pl-4">
            <h2 className="section-heading">Joining Packages</h2>
            <p className="mt-1 text-sm text-[#64748B]">
              Choose the package that fits your start. Joining BV is the base for your bonuses.
            </p>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {JOINING_PACKAGES.map((pkg) => (
              <div
                key={pkg.name}
                className="flex flex-col justify-between overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-xs"
              >
                <div className="bg-[#0D1F3C] px-5 py-3 text-center">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C5A047]">
                    {pkg.label}
                  </span>
                </div>
                <div className="flex flex-1 flex-col justify-between p-6 text-center">
                  <div>
                    <h3 className="font-serif-display text-2xl font-medium text-[#0D1F3C]">
                      {pkg.name}
                    </h3>
                    <p className="mt-2 text-3xl font-bold text-[#0D1F3C]">{pkg.bv}</p>
                    <div className="mx-auto my-3 h-0.5 w-10 bg-[#C5A047]" />
                    <p className="text-xs text-[#64748B]">{pkg.subtitle}</p>
                  </div>

                  <div className="mt-5 rounded-xl border border-[#E2E8F0] bg-[#FAF7F2] px-3 py-2.5">
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-[#64748B]">
                      Package Price
                    </p>
                    <p
                      className={`mt-0.5 text-sm font-semibold ${
                        pkg.priceConfirmed ? 'text-[#0D1F3C]' : 'text-[#9A7A2E]'
                      }`}
                    >
                      {pkg.price}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Internal Prototype Review Toggle */}
        <section className="rounded-3xl border border-[#B8D8F3] bg-white p-6 sm:p-8 shadow-xs">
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
                Structured presentation of the remaining slides from the supplied Business Plan PDF for internal client review.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setShowInternalPreview((s) => !s)}
              className="inline-flex items-center gap-2 self-start rounded-full border border-[#0D1F3C] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#0D1F3C] transition hover:bg-[#0D1F3C] hover:text-white"
            >
              <span>{showInternalPreview ? 'Collapse Preview' : 'Expand Preview'}</span>
              <ChevronDown
                className={`h-4 w-4 transition-transform ${
                  showInternalPreview ? 'rotate-180' : ''
                }`}
              />
            </button>
          </div>

          {showInternalPreview && (
            <div className="mt-8 space-y-12">
              {/* Income Streams at a Glance */}
              <div>
                <h3 className="font-serif-display text-2xl font-medium text-[#0D1F3C]">
                  Income Streams at a Glance
                </h3>
                <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {INCOME_STREAMS_GLANCE.map((stream) => (
                    <div
                      key={stream.title}
                      className="rounded-xl border border-[#E2E8F0] bg-[#FAF7F2]/60 p-5"
                    >
                      <p className="text-2xl font-bold text-[#0D1F3C]">{stream.figure}</p>
                      <p className="mt-1 text-sm font-semibold text-[#103B78]">
                        {stream.title}
                      </p>
                      <p className="mt-1 text-xs text-[#64748B]">{stream.description}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Static Left/Right Team Hierarchy + Direct, Matching & Sponsor Bonus */}
              <div>
                <h3 className="font-serif-display text-2xl font-medium text-[#0D1F3C]">
                  Direct, Matching &amp; Sponsor Matching Bonus
                </h3>
                <p className="mt-1 text-xs text-[#64748B]">
                  Static structural illustration of Left and Right team sides from Slide 5.
                </p>

                {/* Static Team Hierarchy Illustration */}
                <div className="mt-5 rounded-2xl border border-[#E2E8F0] bg-[#FAF7F2] p-6">
                  <div className="mx-auto max-w-md flex flex-col items-center">
                    <div className="rounded-xl bg-[#0D1F3C] px-10 py-3 text-sm font-bold tracking-wider text-white shadow-sm">
                      YOU
                    </div>
                    <svg
                      viewBox="0 0 260 54"
                      className="h-12 w-64"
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
                        <tr key={row.bonus} className="bg-white">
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
                            <tr key={r.pairs}>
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
                            <tr key={r.sides}>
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
                        <tr key={r.rank}>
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
                <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {BV_MILESTONES.map((m) => (
                    <div
                      key={m.label}
                      className="rounded-xl border border-[#E2E8F0] border-t-4 border-t-[#C5A047] bg-white p-5 text-center"
                    >
                      <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#C5A047]">
                        {m.label}
                      </p>
                      <p className="mt-2 text-lg font-bold text-[#0D1F3C]">{m.target}</p>
                      <p className="text-xs text-[#64748B]">Left + Right</p>
                      <div className="mx-auto my-3 h-0.5 w-10 bg-[#C5A047]" />
                      <p className="text-xl font-bold text-[#103B78]">{m.reward}</p>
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
                <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
                  {ROYALTY_CAR_SUPPORT.map((item) => (
                    <div
                      key={item.qualifyOn}
                      className="overflow-hidden rounded-xl border border-[#E2E8F0] bg-white text-center"
                    >
                      <div className="bg-[#0D1F3C] py-2.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C5A047]">
                        Qualify On
                      </div>
                      <div className="p-5 space-y-2">
                        <p className="text-sm font-bold text-[#0D1F3C]">{item.qualifyOn}</p>
                        <p className="text-2xl font-bold text-[#0D1F3C]">{item.carDp}</p>
                        <p className="text-xs text-[#64748B]">DP for car</p>
                        <div className="mx-auto my-2 h-0.5 w-10 bg-[#C5A047]" />
                        <p className="text-xs text-[#64748B]">Plus royalty</p>
                        <p className="text-lg font-bold text-[#9A7A2E]">{item.royalty}</p>
                        <p className="text-xs text-[#64748B]">{item.duration}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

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
                        <tr key={row.stream}>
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
        </section>
      </div>
    </main>
  )
}
