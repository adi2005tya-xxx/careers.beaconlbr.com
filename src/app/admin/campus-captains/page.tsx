import { AlertTriangle, Phone, Mail, AtSign } from 'lucide-react'
import { prisma } from '@/lib/prisma'
import CaptainStatusSelect from '@/components/admin/CaptainStatusSelect'
import { CAPTAIN_CITIES, CAPTAIN_REACH, CAPTAIN_HOURS } from '@/lib/validation/campus-captain'

// Live, auth-gated admin data - never prerendered/cached.
export const instant = false

const label = (list: readonly { value: string; label: string }[], v: string) => list.find(x => x.value === v)?.label ?? v

export default async function AdminCampusCaptainsPage() {
  const items = await prisma.campusCaptainApplication.findMany({ orderBy: { submittedAt: 'desc' }, take: 500 })

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-xl font-bold text-[var(--beacon-navy)]">Campus Captain applications</h1>
        <p className="text-sm text-[var(--text-muted)]">{items.length} total application{items.length === 1 ? '' : 's'}</p>
      </div>

      {items.length === 0 ? (
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-12 text-center text-sm text-[var(--text-muted)]">
          No Campus Captain applications yet.
        </div>
      ) : (
        <div className="space-y-4">
          {items.map(a => (
            <div key={a.id} className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <div className="flex items-center gap-1.5 text-base font-bold text-[var(--beacon-navy)]">
                    {a.fullName}
                    {a.emailStatus === 'FAILED' && <AlertTriangle size={14} className="text-amber-500" aria-label="Confirmation email failed" />}
                  </div>
                  <p className="text-sm text-[var(--text-muted)]">{a.collegeName} · {a.courseAndYear} · {label(CAPTAIN_CITIES, a.city)}</p>
                  <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
                    <a href={`https://wa.me/${a.whatsapp.replace(/\D/g, '')}`} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 hover:text-[var(--beacon-teal)]"><Phone size={13} /> {a.whatsapp}</a>
                    <a href={`mailto:${a.email}`} className="flex items-center gap-1.5 hover:text-[var(--beacon-teal)]"><Mail size={13} /> {a.email}</a>
                    {a.instagram && <a href={`https://instagram.com/${a.instagram}`} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 hover:text-[var(--beacon-teal)]"><AtSign size={13} /> @{a.instagram}</a>}
                  </div>
                </div>
                <div className="text-right">
                  <CaptainStatusSelect id={a.id} status={a.status} />
                  <p className="mt-1 text-xs text-[var(--text-muted)]">{a.submittedAt.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</p>
                </div>
              </div>

              <dl className="mt-4 grid grid-cols-1 gap-x-6 gap-y-2 text-sm sm:grid-cols-3">
                <div><dt className="text-xs font-bold uppercase text-[var(--text-muted)]">Can reach</dt><dd>{label(CAPTAIN_REACH, a.studentsReach)} students</dd></div>
                <div><dt className="text-xs font-bold uppercase text-[var(--text-muted)]">Hours / week</dt><dd>{label(CAPTAIN_HOURS, a.hoursPerWeek)}</dd></div>
                <div><dt className="text-xs font-bold uppercase text-[var(--text-muted)]">Trips friends would enjoy</dt><dd>{a.tripInterests.length ? a.tripInterests.join(', ') : '-'}</dd></div>
                <div className="sm:col-span-3"><dt className="text-xs font-bold uppercase text-[var(--text-muted)]">Clubs / committees</dt><dd>{a.clubs || '-'}</dd></div>
                <div className="sm:col-span-3"><dt className="text-xs font-bold uppercase text-[var(--text-muted)]">Organised a trip or event before</dt><dd>{a.organisedBefore || '-'}</dd></div>
                <div className="sm:col-span-3"><dt className="text-xs font-bold uppercase text-[var(--text-muted)]">Why a Campus Captain</dt><dd className="whitespace-pre-wrap">{a.whyCaptain}</dd></div>
              </dl>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
