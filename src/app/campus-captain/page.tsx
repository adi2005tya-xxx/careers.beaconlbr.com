import type { Metadata } from 'next'
import Image from 'next/image'
import SiteTabs from '@/components/landing/SiteTabs'
import Reveal from '@/components/landing/Reveal'
import Footer from '@/components/landing/Footer'
import CampusCaptainForm from '@/components/campus-captain/CampusCaptainForm'

const SITE_URL = 'https://careers.beaconlbr.com'

export const metadata: Metadata = {
  title: 'Beacon Campus Captain — Lead the trek. Be the Captain.',
  description:
    'Bring your college together for treks and trips run by Beacon’s verified travel planners. Part-time student role for colleges in Pune and Mumbai.',
  alternates: { canonical: `${SITE_URL}/campus-captain` },
  openGraph: {
    title: 'Beacon Campus Captain — Lead the trek. Be the Captain.',
    description: 'Be Beacon’s face on your campus. Part-time student role for Pune & Mumbai colleges.',
    url: `${SITE_URL}/campus-captain`,
    siteName: 'Beacon Careers',
    type: 'website',
  },
}

const TRIP_TYPES = ['🏔️ Treks', '⛺ Camping', '🏖️ Beach trips', '🛣️ Long trips', '🛕 Pilgrimages']

const HIGHLIGHTS = [
  { emoji: '🎒', title: 'Bring your crew', text: 'Get your college together for treks and trips.' },
  { emoji: '✅', title: 'Verified planners', text: 'Every trip is run by Beacon’s verified travel planners.' },
  { emoji: '📣', title: 'Be the face', text: 'Share upcoming plans with your friends and classmates.' },
]

const DOES = [
  { emoji: '📣', text: 'Share Beacon trips in your college groups and with friends' },
  { emoji: '🧭', text: 'Help organise at least one group trip a month for your college' },
  { emoji: '📅', text: 'Keep Beacon updated on your college’s schedule: exams, holidays, fests and long weekends' },
  { emoji: '💬', text: 'Run your college’s Beacon WhatsApp community' },
]

const GETS = [
  { emoji: '💰', title: 'Earn money', tone: 'from-emerald-400 to-teal-500' },
  { emoji: '🏔️', title: 'Travel free*', tone: 'from-sky-400 to-blue-600' },
  { emoji: '📜', title: 'Certificate & Letter of Recommendation', tone: 'from-violet-400 to-purple-600' },
  { emoji: '⭐', title: 'Recognition as “Beacon Campus Captain”', tone: 'from-amber-300 to-orange-500' },
  { emoji: '👕', title: 'Beacon merchandise*', tone: 'from-pink-400 to-rose-500' },
  { emoji: '💼', title: 'Internship opportunity*', tone: 'from-cyan-400 to-teal-600' },
]

const STEPS = [
  { n: '1', title: 'Apply', text: 'Fill the short form below. It takes about three minutes.' },
  { n: '2', title: 'We get in touch', text: 'Our team reaches out to you on WhatsApp.' },
  { n: '3', title: 'Start leading', text: 'Share trips, rally your college and run your Beacon community.' },
]

const WHO = [
  'Currently studying at a college in Pune or Mumbai',
  'Active in college groups, clubs or committees',
  'Comfortable talking to people and organising plans',
  'Can give 3–5 hours a week',
]

export default function CampusCaptainPage() {
  return (
    <main className="pb-20 md:pb-0">
      <SiteTabs />

      {/* HERO: sunrise over the mountains */}
      <section className="relative overflow-hidden bg-[linear-gradient(180deg,#00132b_0%,#002349_35%,#0b4f7a_62%,#f97316_135%)] px-6 pb-44 pt-16 text-white sm:pb-56 sm:pt-24">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <div className="cc-sun absolute left-1/2 top-[44%] h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(253,186,116,0.95)_0%,rgba(249,115,22,0.55)_35%,rgba(249,115,22,0)_70%)] blur-[6px] sm:h-[620px] sm:w-[620px]" />
          <span className="cc-float absolute left-[6%] top-[18%] text-4xl sm:text-6xl">🏔️</span>
          <span className="cc-float absolute right-[8%] top-[14%] text-3xl [animation-delay:1.2s] sm:text-5xl">⛺</span>
          <span className="cc-float absolute left-[14%] top-[56%] hidden text-4xl [animation-delay:2.1s] sm:block">🌅</span>
          <span className="cc-float absolute right-[12%] top-[52%] hidden text-5xl [animation-delay:0.6s] sm:block">🎒</span>
          <svg className="absolute bottom-0 left-0 w-full" viewBox="0 0 1440 260" preserveAspectRatio="none" height="230">
            <path d="M0 260V150l120-60 110 70 130-110 150 120 120-70 140 90 150-130 160 120 120-60 140 80V260Z" fill="#0b3b6f" opacity="0.75" />
            <path d="M0 260V190l140-50 120 60 150-90 130 80 160-70 140 80 130-60 170 90 130-50 160 60V260Z" fill="#06284d" />
            <path d="M0 260V225l200-35 190 40 220-45 210 40 220-40 200 35 200-30V260Z" fill="#00132b" />
          </svg>
        </div>

        <div className="relative mx-auto max-w-4xl text-center">
          <div className="mb-8 flex justify-center">
            <div className="rounded-2xl bg-white px-5 py-3.5 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.5)]">
              <Image src="/beacon-logo.png" alt="Beacon — Life Beyond Routine" width={300} height={300} className="h-20 w-20 object-contain sm:h-24 sm:w-24" priority />
            </div>
          </div>
          <p className="mb-6 inline-block rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-orange-200 backdrop-blur sm:text-xs">
            🎒 Part-time · Student role · Pune &amp; Mumbai colleges
          </p>
          <h1 className="text-5xl font-black leading-[1.02] tracking-tight sm:text-7xl md:text-8xl">
            Lead the trek.<br />
            Be the <span className="bg-gradient-to-r from-amber-300 via-orange-400 to-pink-400 bg-clip-text text-transparent">Captain.</span>
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-lg font-semibold text-white/90 sm:text-2xl">
            Be Beacon&apos;s face on your campus.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href="#apply"
              className="cc-glow w-full rounded-2xl bg-gradient-to-r from-orange-500 to-amber-400 px-9 py-4 text-center text-lg font-extrabold text-white transition hover:-translate-y-0.5 hover:brightness-110 sm:w-auto"
            >
              Apply as Campus Captain 🚀
            </a>
            <a
              href="#perks"
              className="w-full rounded-2xl border border-white/30 bg-white/10 px-9 py-4 text-center text-base font-bold text-white backdrop-blur transition hover:bg-white/20 sm:w-auto"
            >
              See what you get
            </a>
          </div>
        </div>
      </section>

      {/* Scrolling strip of the kinds of trips */}
      <div className="overflow-hidden bg-gradient-to-r from-orange-500 via-amber-400 to-pink-500 py-3.5 text-white" aria-hidden="true">
        <div className="cc-marquee flex w-max gap-10 whitespace-nowrap text-sm font-black uppercase tracking-widest sm:text-base">
          {[0, 1, 2, 3].map(k => (
            <div key={k} className="flex gap-10">
              {TRIP_TYPES.map(t => <span key={`${k}-${t}`}>{t}</span>)}
            </div>
          ))}
        </div>
      </div>

      {/* About */}
      <section className="px-6 py-20">
        <div className="mx-auto max-w-5xl">
          <Reveal>
            <h2 className="text-center text-3xl font-black tracking-tight text-[var(--beacon-navy)] sm:text-5xl">About the role</h2>
            <p className="mx-auto mt-5 max-w-2xl text-center text-base leading-relaxed text-[var(--text-muted)] sm:text-lg">
              As a Campus Captain, you&apos;ll bring your college together for treks and trips run by Beacon&apos;s verified travel planners,
              and share upcoming plans with your friends and classmates.
            </p>
          </Reveal>
          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-3">
            {HIGHLIGHTS.map((h, i) => (
              <Reveal key={h.title} delay={i * 80} className="h-full">
                <div className="h-full rounded-3xl border border-orange-100 bg-gradient-to-br from-orange-50 to-white p-7 text-center shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition duration-300 hover:-translate-y-1.5 hover:shadow-[0_24px_48px_-20px_rgba(249,115,22,0.35)]">
                  <div className="text-5xl">{h.emoji}</div>
                  <h3 className="mt-4 text-lg font-extrabold text-[var(--beacon-navy)]">{h.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">{h.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* What you'll do */}
      <section className="bg-[var(--beacon-navy)] px-6 py-20 text-white">
        <div className="mx-auto max-w-5xl">
          <Reveal>
            <h2 className="text-center text-3xl font-black tracking-tight sm:text-5xl">What you&apos;ll do</h2>
          </Reveal>
          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2">
            {DOES.map((d, i) => (
              <Reveal key={d.text} delay={i * 70} className="h-full">
                <div className="flex h-full items-start gap-4 rounded-3xl border border-white/10 bg-white/5 p-6 transition duration-300 hover:-translate-y-1 hover:border-orange-300/40 hover:bg-white/10">
                  <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-orange-400 to-pink-500 text-2xl shadow-lg">{d.emoji}</span>
                  <p className="pt-1 text-base font-semibold leading-relaxed text-white/95">{d.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* What you get */}
      <section id="perks" className="scroll-mt-16 px-6 py-20">
        <div className="mx-auto max-w-5xl">
          <Reveal>
            <h2 className="text-center text-3xl font-black tracking-tight text-[var(--beacon-navy)] sm:text-5xl">What you get</h2>
            <p className="mt-3 text-center text-base font-semibold text-[var(--text-muted)]">Captains don&apos;t just organise. They earn, travel and grow.</p>
          </Reveal>
          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {GETS.map((g, i) => (
              <Reveal key={g.title} delay={(i % 3) * 80} className="h-full">
                <div className="group relative h-full overflow-hidden rounded-3xl border border-[var(--border)] bg-white p-7 shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition duration-300 hover:-translate-y-1.5 hover:shadow-[0_28px_52px_-22px_rgba(0,35,73,0.3)]">
                  <div className={`absolute -right-6 -top-6 h-24 w-24 rounded-full bg-gradient-to-br ${g.tone} opacity-20 transition duration-300 group-hover:scale-150 group-hover:opacity-30`} />
                  <div className={`relative flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br ${g.tone} text-3xl shadow-lg transition duration-300 group-hover:-rotate-6 group-hover:scale-110`}>{g.emoji}</div>
                  <h3 className="relative mt-5 text-lg font-extrabold leading-snug text-[var(--beacon-navy)]">{g.title}</h3>
                </div>
              </Reveal>
            ))}
          </div>
          <p className="mt-6 text-center text-xs text-[var(--text-muted)]">*Subject to performance and programme terms.</p>
        </div>
      </section>

      {/* How it works */}
      <section className="bg-gradient-to-b from-orange-50 to-white px-6 py-20">
        <div className="mx-auto max-w-5xl">
          <Reveal>
            <h2 className="text-center text-3xl font-black tracking-tight text-[var(--beacon-navy)] sm:text-5xl">How it works</h2>
          </Reveal>
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-3">
            {STEPS.map((s, i) => (
              <Reveal key={s.n} delay={i * 90} className="h-full">
                <div className="h-full rounded-3xl bg-white p-7 text-center shadow-[0_20px_44px_-24px_rgba(0,35,73,0.25)]">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-orange-500 to-amber-400 text-2xl font-black text-white shadow-lg">{s.n}</div>
                  <h3 className="mt-4 text-lg font-extrabold text-[var(--beacon-navy)]">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">{s.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Who can apply */}
      <section className="px-6 py-20">
        <div className="mx-auto max-w-3xl">
          <Reveal>
            <h2 className="text-center text-3xl font-black tracking-tight text-[var(--beacon-navy)] sm:text-5xl">Is this you?</h2>
            <p className="mt-3 text-center text-base font-semibold text-[var(--text-muted)]">Who can apply</p>
          </Reveal>
          <ul className="mt-10 space-y-3">
            {WHO.map((w, i) => (
              <Reveal key={w} delay={i * 60}>
                <li className="flex items-center gap-4 rounded-2xl border border-[var(--border)] bg-white p-5 shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-emerald-400 to-teal-500 text-lg font-black text-white">✓</span>
                  <span className="text-base font-semibold text-[var(--text)]">{w}</span>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Apply */}
      <section id="apply" className="scroll-mt-16 bg-[linear-gradient(180deg,#f8fafc_0%,#e0f7fa_100%)] px-6 py-24">
        <div className="mx-auto max-w-2xl">
          <Reveal>
            <span className="block text-center text-xs font-black uppercase tracking-[0.25em] text-orange-500">Ready to lead? 🎒</span>
            <h2 className="mt-3 text-center text-3xl font-black tracking-tight text-[var(--beacon-navy)] sm:text-5xl">Become a Campus Captain</h2>
            <p className="mx-auto mt-4 max-w-md text-center text-sm text-[var(--text-muted)] sm:text-base">Takes about three minutes.</p>
          </Reveal>
          <Reveal delay={100}>
            <div className="mt-10">
              <CampusCaptainForm />
            </div>
          </Reveal>
        </div>
      </section>

      <Footer />

      {/* Phones: the apply button stays on screen */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-white/20 bg-[var(--beacon-navy)]/95 p-3 backdrop-blur md:hidden">
        <a href="#apply" className="block rounded-xl bg-gradient-to-r from-orange-500 to-amber-400 py-3 text-center text-sm font-extrabold text-white shadow-lg">
          Apply as Campus Captain 🚀
        </a>
      </div>
    </main>
  )
}
