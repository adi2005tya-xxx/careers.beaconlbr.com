'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

// The two things you can do at Beacon Careers: an internship, or become a Campus Captain.
const TABS = [
  { href: '/', label: 'Internships' },
  { href: '/campus-captain', label: 'Campus Captain' },
]

export default function SiteTabs() {
  const pathname = usePathname()
  return (
    <nav aria-label="Beacon Careers" className="sticky top-0 z-40 border-b border-white/10 bg-[var(--beacon-navy)]/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-center gap-2 px-4 py-2.5">
        {TABS.map(t => {
          const active = t.href === '/' ? pathname === '/' : pathname.startsWith(t.href)
          return (
            <Link
              key={t.href}
              href={t.href}
              aria-current={active ? 'page' : undefined}
              className={`rounded-full px-5 py-2 text-sm font-bold transition ${
                active ? 'bg-[var(--beacon-teal)] text-white shadow-[0_8px_20px_-8px_rgba(0,151,166,0.7)]' : 'text-white/70 hover:bg-white/10 hover:text-white'
              }`}
            >
              {t.label}
            </Link>
          )
        })}
      </div>
    </nav>
  )
}
