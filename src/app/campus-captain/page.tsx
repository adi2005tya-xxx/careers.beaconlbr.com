import type { Metadata } from 'next'
import Image from 'next/image'
import { Wallet, Mountain, ScrollText, Star, Shirt, Briefcase, CheckCircle2 } from 'lucide-react'
import SiteTabs from '@/components/landing/SiteTabs'
import FlightPath from '@/components/landing/FlightPath'
import Reveal from '@/components/landing/Reveal'
import Footer from '@/components/landing/Footer'
import CampusCaptainForm from '@/components/campus-captain/CampusCaptainForm'

const SITE_URL = 'https://careers.beaconlbr.com'

export const metadata: Metadata = {
  title: 'Beacon Campus Captain — Be Beacon’s face on your campus',
  description:
    'Bring your college together for treks and trips run by Beacon’s verified travel planners. Part-time student role for colleges in Pune and Mumbai.',
  alternates: { canonical: `${SITE_URL}/campus-captain` },
  openGraph: {
    title: 'Beacon Campus Captain',
    description: 'Be Beacon’s face on your campus. Part-time student role for Pune & Mumbai colleges.',
    url: `${SITE_URL}/campus-captain`,
    siteName: 'Beacon Careers',
    type: 'website',
  },
}

const DOES = [
  'Share Beacon trips in your college groups and with friends',
  'Help organise at least one group trip a month for your college',
  'Keep Beacon updated on your college’s schedule: exams, holidays, fests and long weekends',
  'Run your college’s Beacon WhatsApp community',
]

const GETS = [
  { icon: Wallet, title: 'Earn money', note: '' },
  { icon: Mountain, title: 'Travel free*', note: '' },
  { icon: ScrollText, title: 'Certificate & Letter of Recommendation', note: '' },
  { icon: Star, title: 'Recognition as “Beacon Campus Captain”', note: '' },
  { icon: Shirt, title: 'Beacon merchandise*', note: '' },
  { icon: Briefcase, title: 'Internship opportunity*', note: '' },
]

const WHO = [
  'Currently studying at a college in Pune or Mumbai',
  'Active in college groups, clubs or committees',
  'Comfortable talking to people and organising plans',
  'Can give 3–5 hours a week',
]

export default function CampusCaptainPage() {
  return (
    <main>
      <SiteTabs />

      <section className="relative overflow-hidden bg-[var(--beacon-navy)] px-6 py-24 text-white sm:py-32">
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute left-1/2 top-[-18%] h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-[var(--beacon-teal)]/25 blur-[120px]" />
          <div className="absolute right-[-10%] bottom-[-20%] h-[420px] w-[420px] rounded-full bg-[var(--beacon-cyan)]/15 blur-[110px]" />
          <FlightPath />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[var(--beacon-navy)]" />
        </div>

        <div className="relative mx-auto max-w-4xl text-center">
          <div className="mb-10 flex justify-center">
            <div className="rounded-2xl bg-white px-6 py-4 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.5)]">
              <Image src="/beacon-logo.png" alt="Beacon — Life Beyond Routine" width={300} height={300} className="h-24 w-24 object-contain sm:h-28 sm:w-28" priority />
            </div>
          </div>
          <p className="mb-5 inline-block rounded-full border border-white/20 bg-white/5 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-[var(--beacon-cyan)]">
            Part-time · Student role · Pune &amp; Mumbai colleges
          </p>
          <h1 className="text-5xl font-extrabold tracking-tight sm:text-6xl md:text-7xl">
            🎒 Beacon<br className="hidden sm:block" /> Campus Captain
          </h1>
          <p className="mt-6 text-lg font-medium tracking-wide text-[var(--beacon-cyan)] sm:text-xl">
            Be Beacon&apos;s face on your campus.
          </p>
          <div className="mt-12 flex justify-center">
            <a
              href="#apply"
              className="w-full rounded-xl bg-[var(--beacon-teal)] px-8 py-3.5 text-center text-base font-bold text-white shadow-[0_12px_30px_-8px_rgba(0,151,166,0.6)] transition hover:-translate-y-0.5 hover:bg-[var(--beacon-cyan)] sm:w-auto"
            >
              Apply as Campus Captain
            </a>
          </div>
        </div>
      </section>

      <section className="px-6 py-20">
        <div className="mx-auto max-w-3xl">
          <Reveal>
            <h2 className="text-center text-3xl font-extrabold tracking-tight text-[var(--beacon-navy)] sm:text-4xl">About the role</h2>
            <p className="mt-6 text-center text-base leading-relaxed text-[var(--text-muted)] sm:text-lg">
              Be Beacon&apos;s face on your campus. As a Campus Captain, you&apos;ll bring your college together for treks and trips run by
              Beacon&apos;s verified travel planners, and share upcoming plans with your friends and classmates.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-[var(--surface)] px-6 py-20">
        <div className="mx-auto max-w-4xl">
          <Reveal>
            <h2 className="text-center text-3xl font-extrabold tracking-tight text-[var(--beacon-navy)] sm:text-4xl">What you&apos;ll do</h2>
          </Reveal>
          <ul className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {DOES.map((d, i) => (
              <Reveal key={d} delay={i * 70} className="h-full">
                <li className="flex h-full items-start gap-3 rounded-2xl border border-[var(--border)] bg-[var(--background)] p-5">
                  <CheckCircle2 size={20} className="mt-0.5 shrink-0 text-[var(--beacon-teal)]" />
                  <span className="text-sm font-medium leading-relaxed text-[var(--text)] sm:text-base">{d}</span>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="px-6 py-20">
        <div className="mx-auto max-w-5xl">
          <Reveal>
            <h2 className="text-center text-3xl font-extrabold tracking-tight text-[var(--beacon-navy)] sm:text-4xl">What you get</h2>
          </Reveal>
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {GETS.map(({ icon: Icon, title }, i) => (
              <Reveal key={title} delay={(i % 3) * 80} className="h-full">
                <div className="group h-full rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-7 shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition duration-300 hover:-translate-y-1 hover:border-[var(--beacon-teal)]/30 hover:shadow-[0_24px_48px_-20px_rgba(0,35,73,0.18)]">
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-[var(--beacon-teal)] to-[var(--beacon-cyan)] text-white shadow-[0_8px_20px_-6px_rgba(0,151,166,0.5)] transition-transform duration-300 group-hover:scale-105">
                    <Icon size={22} />
                  </div>
                  <h3 className="text-base font-bold text-[var(--beacon-navy)]">{title}</h3>
                </div>
              </Reveal>
            ))}
          </div>
          <p className="mt-6 text-center text-xs text-[var(--text-muted)]">*Subject to performance and programme terms.</p>
        </div>
      </section>

      <section className="bg-[var(--surface)] px-6 py-20">
        <div className="mx-auto max-w-3xl">
          <Reveal>
            <h2 className="text-center text-3xl font-extrabold tracking-tight text-[var(--beacon-navy)] sm:text-4xl">Who can apply</h2>
          </Reveal>
          <ul className="mt-10 space-y-3">
            {WHO.map((w, i) => (
              <Reveal key={w} delay={i * 60}>
                <li className="flex items-start gap-3 rounded-2xl border border-[var(--border)] bg-[var(--background)] p-5">
                  <CheckCircle2 size={20} className="mt-0.5 shrink-0 text-[var(--beacon-teal)]" />
                  <span className="text-sm font-medium text-[var(--text)] sm:text-base">{w}</span>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section id="apply" className="scroll-mt-16 px-6 py-24">
        <div className="mx-auto max-w-2xl">
          <Reveal>
            <span className="block text-center text-xs font-bold uppercase tracking-[0.2em] text-[var(--beacon-teal)]">Join Us</span>
            <h2 className="mt-3 text-center text-3xl font-extrabold tracking-tight text-[var(--beacon-navy)] sm:text-4xl">Application Form</h2>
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
    </main>
  )
}
