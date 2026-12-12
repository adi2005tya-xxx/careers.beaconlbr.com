'use client'

import { useRef, useState } from 'react'
import { Loader2, CheckCircle2 } from 'lucide-react'
import {
  captainSchema, MAX_WHY_LENGTH, CAPTAIN_CITIES, CAPTAIN_REACH, CAPTAIN_HOURS, CAPTAIN_TRIP_TYPES,
} from '@/lib/validation/campus-captain'

interface FormState {
  fullName: string
  collegeName: string
  courseAndYear: string
  city: string
  whatsapp: string
  email: string
  instagram: string
  clubs: string
  studentsReach: string
  organisedBefore: string
  tripInterests: string[]
  hoursPerWeek: string
  whyCaptain: string
  agreedGuidelines: boolean
  honeypot: string
}

const INITIAL_STATE: FormState = {
  fullName: '', collegeName: '', courseAndYear: '', city: '', whatsapp: '', email: '', instagram: '', clubs: '',
  studentsReach: '', organisedBefore: '', tripInterests: [], hoursPerWeek: '', whyCaptain: '',
  agreedGuidelines: false, honeypot: '',
}

export default function CampusCaptainForm() {
  const [form, setForm] = useState<FormState>(INITIAL_STATE)
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({})
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')
  const [formError, setFormError] = useState<string | null>(null)
  const submittingRef = useRef(false)

  const field = <K extends keyof FormState>(key: K) => ({
    value: form[key] as string,
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
      setForm(prev => ({ ...prev, [key]: e.target.value }))
      setFieldErrors(prev => ({ ...prev, [key]: '' }))
    },
  })

  const toggleTrip = (t: string) =>
    setForm(prev => ({ ...prev, tripInterests: prev.tripInterests.includes(t) ? prev.tripInterests.filter(x => x !== t) : [...prev.tripInterests, t] }))

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (submittingRef.current) return

    const parsed = captainSchema.safeParse(form)
    if (!parsed.success) {
      const errors: Record<string, string> = {}
      for (const issue of parsed.error.issues) {
        const key = issue.path.join('.')
        if (!errors[key]) errors[key] = issue.message
      }
      setFieldErrors(errors)
      setFormError('Please fix the highlighted fields.')
      return
    }

    submittingRef.current = true
    setStatus('submitting')
    setFormError(null)
    setFieldErrors({})

    try {
      const res = await fetch('/api/campus-captain', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(parsed.data),
      })

      if (res.status === 201) {
        setStatus('success')
        return
      }

      const data = await res.json().catch(() => ({}))
      if (res.status === 429) {
        setFormError('Too many applications submitted from this connection recently. Please try again later.')
      } else if (res.status === 400 && data.fieldErrors) {
        setFieldErrors(data.fieldErrors)
        setFormError('Please fix the highlighted fields.')
      } else {
        setFormError('Something went wrong submitting your application. Please try again.')
      }
      setStatus('error')
    } catch {
      setFormError('Network error — please check your connection and try again.')
      setStatus('error')
    } finally {
      submittingRef.current = false
    }
  }

  if (status === 'success') {
    return (
      <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-10 text-center shadow-sm">
        <CheckCircle2 size={44} className="mx-auto text-[var(--beacon-teal)]" />
        <h3 className="mt-4 text-xl font-bold text-[var(--beacon-navy)]">Application Received</h3>
        <p className="mt-2 text-sm text-[var(--text-muted)]">
          Thanks for applying to be a Beacon Campus Captain. Check your email for confirmation — our team will
          review your application and get in touch on WhatsApp about the next steps.
        </p>
      </div>
    )
  }

  const inputClass = (key: string) =>
    `w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none transition focus:border-[var(--beacon-teal)] focus:ring-4 focus:ring-[var(--beacon-teal)]/10 ${
      fieldErrors[key] ? 'border-red-400' : 'border-[var(--border)]'
    }`

  return (
    <form onSubmit={handleSubmit} className="relative rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-[0_32px_64px_-32px_rgba(15,23,42,0.2)] sm:p-9">
      <h3 className="text-xl font-bold text-[var(--beacon-navy)]">Apply as Campus Captain</h3>

      {/* Honeypot - hidden from real users */}
      <input type="text" tabIndex={-1} autoComplete="off" className="absolute left-[-9999px] h-0 w-0 opacity-0" value={form.honeypot} onChange={field('honeypot').onChange} aria-hidden="true" />

      <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
        <FormField label="Full Name" error={fieldErrors.fullName}>
          <input type="text" required className={inputClass('fullName')} {...field('fullName')} />
        </FormField>
        <FormField label="College Name" error={fieldErrors.collegeName}>
          <input type="text" required className={inputClass('collegeName')} {...field('collegeName')} />
        </FormField>
        <FormField label="Course and Year" error={fieldErrors.courseAndYear}>
          <input type="text" required placeholder="e.g. B.Com, 2nd year" className={inputClass('courseAndYear')} {...field('courseAndYear')} />
        </FormField>
        <FormField label="City" error={fieldErrors.city}>
          <select required className={inputClass('city')} {...field('city')}>
            <option value="">Select city</option>
            {CAPTAIN_CITIES.map(c => <option key={c.value} value={c.value}>{c.label}</option>)}
          </select>
        </FormField>
        <FormField label="WhatsApp Number" error={fieldErrors.whatsapp}>
          <input type="tel" required className={inputClass('whatsapp')} {...field('whatsapp')} />
        </FormField>
        <FormField label="Email Address" error={fieldErrors.email}>
          <input type="email" required className={inputClass('email')} {...field('email')} />
        </FormField>
        <FormField label="Instagram Handle (optional)" error={fieldErrors.instagram}>
          <input type="text" placeholder="@yourhandle" className={inputClass('instagram')} {...field('instagram')} />
        </FormField>
        <FormField label="Clubs or Committees You're Part Of" error={fieldErrors.clubs}>
          <input type="text" className={inputClass('clubs')} {...field('clubs')} />
        </FormField>
        <FormField label="Students You Can Reach via WhatsApp Groups" error={fieldErrors.studentsReach}>
          <select required className={inputClass('studentsReach')} {...field('studentsReach')}>
            <option value="">Select a range</option>
            {CAPTAIN_REACH.map(r => <option key={r.value} value={r.value}>{r.label}</option>)}
          </select>
        </FormField>
        <FormField label="Hours per Week You Can Give" error={fieldErrors.hoursPerWeek}>
          <select required className={inputClass('hoursPerWeek')} {...field('hoursPerWeek')}>
            <option value="">Select hours</option>
            {CAPTAIN_HOURS.map(h => <option key={h.value} value={h.value}>{h.label}</option>)}
          </select>
        </FormField>
      </div>

      <div className="mt-5">
        <FormField label="Have You Organised a Trip or Event Before?" error={fieldErrors.organisedBefore}>
          <input type="text" maxLength={500} placeholder="A short answer is fine" className={inputClass('organisedBefore')} {...field('organisedBefore')} />
        </FormField>
      </div>

      <fieldset className="mt-5">
        <legend className="mb-2 block text-sm font-semibold text-[var(--beacon-navy)]">Trips Your Friends Would Enjoy</legend>
        <div className="flex flex-wrap gap-2.5">
          {CAPTAIN_TRIP_TYPES.map(t => {
            const on = form.tripInterests.includes(t)
            return (
              <label key={t} className={`flex cursor-pointer items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition ${on ? 'border-[var(--beacon-teal)] bg-[var(--beacon-teal)]/10 text-[var(--beacon-navy)]' : 'border-[var(--border)] text-[var(--text-muted)] hover:border-[var(--beacon-teal)]/50'}`}>
                <input type="checkbox" checked={on} onChange={() => toggleTrip(t)} className="h-4 w-4 accent-[var(--beacon-teal)]" />
                {t}
              </label>
            )
          })}
        </div>
      </fieldset>

      <div className="mt-5">
        <FormField label="Why Do You Want to Be a Campus Captain?" error={fieldErrors.whyCaptain}>
          <textarea required rows={3} maxLength={MAX_WHY_LENGTH} className={inputClass('whyCaptain')} {...field('whyCaptain')} />
          <p className="mt-1 text-right text-xs text-[var(--text-muted)]">{form.whyCaptain.length} / {MAX_WHY_LENGTH}</p>
        </FormField>
      </div>

      <label className="mt-4 flex items-start gap-2.5 text-xs text-[var(--text-muted)]">
        <input
          type="checkbox"
          required
          checked={form.agreedGuidelines}
          onChange={e => { setForm(prev => ({ ...prev, agreedGuidelines: e.target.checked })); setFieldErrors(prev => ({ ...prev, agreedGuidelines: '' })) }}
          className="mt-0.5 h-4 w-4 shrink-0 rounded border-[var(--border)]"
        />
        <span>I agree to share trips only through official Beacon links and follow Beacon&apos;s guidelines. Trips are run by Beacon&apos;s verified planners.</span>
      </label>
      {fieldErrors.agreedGuidelines && <p className="mt-1 text-xs font-medium text-red-600">{fieldErrors.agreedGuidelines}</p>}

      {formError && <p className="mt-4 rounded-lg bg-red-50 px-3.5 py-2.5 text-sm font-medium text-red-700">{formError}</p>}

      <button
        type="submit"
        disabled={status === 'submitting'}
        className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-orange-500 to-amber-400 px-6 py-4 text-base font-extrabold text-white shadow-[0_14px_32px_-10px_rgba(249,115,22,0.6)] transition hover:-translate-y-0.5 hover:brightness-110 disabled:cursor-not-allowed disabled:translate-y-0 disabled:opacity-60 disabled:shadow-none"
      >
        {status === 'submitting' && <Loader2 size={16} className="animate-spin" />}
        {status === 'submitting' ? 'Submitting…' : 'Submit Application 🚀'}
      </button>
    </form>
  )
}

function FormField({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="mb-1.5 block text-sm font-semibold text-[var(--beacon-navy)]">{label}</label>
      {children}
      {error && <p className="mt-1 text-xs font-medium text-red-600">{error}</p>}
    </div>
  )
}
