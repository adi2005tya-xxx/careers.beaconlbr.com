import type { Metadata } from 'next'
import Image from 'next/image'
import {
  Wallet, Mountain, ScrollText, Award, Shirt, Briefcase, Megaphone, Compass, CalendarDays, MessageCircle,
  ShieldCheck, Users, Check, Clock, MapPin, GraduationCap, ArrowRight,
} from 'lucide-react'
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

const FACTS = [
  { icon: GraduationCap, label: 'Role', value: 'Part-time student role' },
  { icon: MapPin, label: 'Where', value: 'Pune & Mumbai colleges' },
  { icon: Clock, label: 'Time', value: '3–5 hours a week' },
  { icon: ShieldCheck, label: 'Trips', value: 'Run by verified planners' },
]

const PILLARS = [
  { icon: Users, title: 'Bring your crew', text: 'Get your college together for treks and trips.' },
  { icon: ShieldCheck, title: 'Verified planners', text: 'Every trip is run by Beacon’s verified travel planners.' },
  { icon: Megaphone, title: 'Be the face', text: 'Share upcoming plans with your friends and classmates.' },
]

const DOES = [
  { icon: Megaphone, text: 'Share Beacon trips in your college groups and with friends' },
  { icon: Compass, text: 'Help organise at least one group trip a month for your college' },
  { icon: CalendarDays, text: 'Keep Beacon updated on your college’s schedule: exams, holidays, fests and long weekends' },
  { icon: MessageCircle, text: 'Run your college’s Beacon WhatsApp community' },
]

const GETS = [
  { icon: Wallet, title: 'Earn money' },
  { icon: Mountain, title: 'Travel free*' },
  { icon: ScrollText, title: 'Certificate & Letter of Recommendation' },
  { icon: Award, title: 'Recognition as “Beacon Campus Captain”' },
  { icon: Shirt, title: 'Beacon merchandise*' },
  { icon: Briefcase, title: 'Internship opportunity*' },
]

const STEPS = [
  { n: '01', title: 'Apply', text: 'Fill the short form below. It takes about three minutes.' },
  { n: '02', title: 'We get in touch', text: 'Our team reaches out to you on WhatsApp.' },
  { n: '03', title: 'Start leading', text: 'Share trips, rally your college and run your Beacon community.' },
]

const WHO = [
  'Currently studying at a college in Pune or Mumbai',
  'Active in college groups, clubs or committees',
  'Comfortable talking to people and organising plans',
  'Can give 3–5 hours a week',
]

const GOLD = 'text-[#E3B866]'

export default function CampusCaptainPage() {
  return (
    <main className="pb-20 md:pb-0">
      <SiteTabs />

      {/* HERO: calm, dark, editorial */}
      <section className="relative overflow-hidden bg-[#00152e] px-6 py-20 text-white sm:py-28">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <div className="absolute -right-40 -top-40 h-[640px] w-[640px] rounded-full bg-[radial-gradient(circle,rgba(0,151,166,0.28)_0%,rgba(0,151,166,0)_65%)]" />
          <div className="absolute -bottom-52 -left-40 h-[560px] w-[560px] rounded-full bg-[radial-gradient(circle,rgba(0,59,115,0.55)_0%,rgba(0,59,115,0)_65%)]" />
          <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
        </div>

        <div className="relative mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-[1.25fr_1fr]">
          <div>
            <div className="mb-10 flex items-center gap-4">
              <div className="rounded-xl bg-white p-2.5 shadow-[0_10px_30px_-12px_rgba(0,0,0,0.6)]">
                <Image src="/beacon-logo.png" alt="Beacon — Life Beyond Routine" width={200} height={200} className="h-12 w-12 object-contain sm:h-14 sm:w-14" priority />
              </div>
              <span className="h-px w-10 bg-white/25" />
              <span className="text-xs font-semibold uppercase tracking-[0.28em] text-white/60">Campus Captain</span>
            </div>

            <h1 className="text-5xl font-semibold leading-[1.04] tracking-tight sm:text-6xl lg:text-7xl">
              Lead the trek.<br />
              Be the <span className={GOLD}>Captain.</span>
            </h1>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-white/75 sm:text-xl">
              Be Beacon&apos;s face on your campus.
            </p>

            <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href="#apply"
                className="group inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--beacon-teal)] px-8 py-4 text-base font-semibold text-white shadow-[0_18px_40px_-16px_rgba(0,151,166,0.8)] transition hover:bg-[var(--beacon-cyan)]"
              >
                Apply as Campus Captain
                <ArrowRight size={18} className="transition group-hover:translate-x-0.5" />
              </a>
              <a href="#perks" className="inline-flex items-center justify-center rounded-xl border border-white/20 px-8 py-4 text-base font-semibold text-white/90 transition hover:border-white/40 hover:bg-white/5">
                See what you get
              </a>
            </div>
          </div>

          {/* At a glance */}
          <dl className="rounded-2xl border border-white/10 bg-white/[0.04] p-2 backdrop-blur-sm">
            {FACTS.map(({ icon: Icon, label, value }, i) => (
              <div key={label} className={`flex items-center gap-4 px-5 py-4 ${i > 0 ? 'border-t border-white/10' : ''}`}>
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-[#E3B866]">
                  <Icon size={19} strokeWidth={1.6} />
                </span>
                <div>
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/45">{label}</dt>
                  <dd className="mt-0.5 text-base font-medium text-white">{value}</dd>
                </div>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* About */}
      <section className="px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <div className="grid gap-8 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
              <div>
                <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[var(--beacon-teal)]">The role</span>
                <h2 className="mt-3 text-4xl font-semibold tracking-tight text-[var(--beacon-navy)] sm:text-5xl">About the role</h2>
              </div>
              <p className="text-lg leading-relaxed text-[var(--text-muted)]">
                As a Campus Captain, you&apos;ll bring your college together for treks and trips run by Beacon&apos;s verified travel planners,
                and share upcoming plans with your friends and classmates.
              </p>
            </div>
          </Reveal>
          <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--border)] sm:grid-cols-3">
            {PILLARS.map(({ icon: Icon, title, text }, i) => (
              <Reveal key={title} delay={i * 80} className="h-full">
                <div className="h-full bg-white p-8">
                  <Icon size={26} strokeWidth={1.5} className="text-[var(--beacon-teal)]" />
                  <h3 className="mt-5 text-lg font-semibold text-[var(--beacon-navy)]">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">{text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* What you'll do */}
      <section className="bg-[#00152e] px-6 py-24 text-white">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <span className={`text-xs font-semibold uppercase tracking-[0.25em] ${GOLD}`}>Responsibilities</span>
            <h2 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">What you&apos;ll do</h2>
          </Reveal>
          <ul className="mt-12 divide-y divide-white/10 border-y border-white/10">
            {DOES.map(({ icon: Icon, text }, i) => (
              <Reveal key={text} delay={i * 60}>
                <li className="flex items-start gap-6 py-7 sm:items-center">
                  <span className="w-10 shrink-0 text-2xl font-light tabular-nums text-white/30">{String(i + 1).padStart(2, '0')}</span>
                  <Icon size={22} strokeWidth={1.5} className="mt-0.5 shrink-0 text-[#E3B866] sm:mt-0" />
                  <p className="text-lg font-medium leading-snug text-white/90">{text}</p>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* What you get */}
      <section id="perks" className="scroll-mt-16 px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[var(--beacon-teal)]">Benefits</span>
            <h2 className="mt-3 text-4xl font-semibold tracking-tight text-[var(--beacon-navy)] sm:text-5xl">What you get</h2>
          </Reveal>
          <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--border)] sm:grid-cols-2 lg:grid-cols-3">
            {GETS.map(({ icon: Icon, title }, i) => (
              <Reveal key={title} delay={(i % 3) * 70} className="h-full">
                <div className="group flex h-full items-center gap-5 bg-white p-8 transition hover:bg-[#f3fafb]">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[var(--border)] text-[var(--beacon-teal)] transition group-hover:border-[var(--beacon-teal)]/40">
                    <Icon size={22} strokeWidth={1.5} />
                  </span>
                  <h3 className="text-base font-semibold leading-snug text-[var(--beacon-navy)]">{title}</h3>
                </div>
              </Reveal>
            ))}
          </div>
          <p className="mt-5 text-xs text-[var(--text-muted)]">*Subject to performance and programme terms.</p>
        </div>
      </section>

      {/* How it works */}
      <section className="border-y border-[var(--border)] bg-white px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[var(--beacon-teal)]">Process</span>
            <h2 className="mt-3 text-4xl font-semibold tracking-tight text-[var(--beacon-navy)] sm:text-5xl">How it works</h2>
          </Reveal>
          <div className="mt-12 grid gap-10 sm:grid-cols-3">
            {STEPS.map((s, i) => (
              <Reveal key={s.n} delay={i * 90}>
                <div className="border-t-2 border-[var(--beacon-teal)] pt-6">
                  <span className="text-sm font-semibold tabular-nums tracking-widest text-[var(--beacon-teal)]">{s.n}</span>
                  <h3 className="mt-3 text-xl font-semibold text-[var(--beacon-navy)]">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">{s.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Who can apply */}
      <section className="px-6 py-24">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
          <Reveal>
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[var(--beacon-teal)]">Eligibility</span>
            <h2 className="mt-3 text-4xl font-semibold tracking-tight text-[var(--beacon-navy)] sm:text-5xl">Who can apply</h2>
          </Reveal>
          <ul className="space-y-1">
            {WHO.map((w, i) => (
              <Reveal key={w} delay={i * 60}>
                <li className="flex items-center gap-4 border-b border-[var(--border)] py-5">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[var(--beacon-teal)]/10 text-[var(--beacon-teal)]"><Check size={15} strokeWidth={2.5} /></span>
                  <span className="text-base font-medium text-[var(--text)]">{w}</span>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Apply */}
      <section id="apply" className="scroll-mt-16 bg-[#eef4f7] px-6 py-24">
        <div className="mx-auto max-w-2xl">
          <Reveal>
            <span className="block text-center text-xs font-semibold uppercase tracking-[0.25em] text-[var(--beacon-teal)]">Apply</span>
            <h2 className="mt-3 text-center text-4xl font-semibold tracking-tight text-[var(--beacon-navy)] sm:text-5xl">Become a Campus Captain</h2>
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
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-white/10 bg-[#00152e]/95 p-3 backdrop-blur md:hidden">
        <a href="#apply" className="block rounded-xl bg-[var(--beacon-teal)] py-3 text-center text-sm font-semibold text-white">
          Apply as Campus Captain
        </a>
      </div>
    </main>
  )
}
