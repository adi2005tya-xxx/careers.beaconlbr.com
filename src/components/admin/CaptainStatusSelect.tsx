'use client'

import { useState } from 'react'

const STATUSES: { value: string; label: string }[] = [
  { value: 'SUBMITTED', label: 'Submitted' },
  { value: 'UNDER_REVIEW', label: 'Under Review' },
  { value: 'SHORTLISTED', label: 'Shortlisted' },
  { value: 'INTERVIEW', label: 'Interview' },
  { value: 'SELECTED', label: 'Selected' },
  { value: 'REJECTED', label: 'Rejected' },
]

export default function CaptainStatusSelect({ id, status }: { id: string; status: string }) {
  const [value, setValue] = useState(status)
  const [saving, setSaving] = useState(false)
  const [failed, setFailed] = useState(false)

  async function change(next: string) {
    const before = value
    setValue(next); setSaving(true); setFailed(false)
    try {
      const res = await fetch(`/api/admin/campus-captains/${id}`, { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ status: next }) })
      if (!res.ok) throw new Error()
    } catch {
      setValue(before); setFailed(true)
    } finally {
      setSaving(false)
    }
  }

  return (
    <div>
      <select
        value={value}
        disabled={saving}
        onChange={e => void change(e.target.value)}
        className="rounded-lg border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1.5 text-sm font-semibold text-[var(--beacon-navy)] outline-none focus:border-[var(--beacon-teal)] disabled:opacity-60"
      >
        {STATUSES.map(s => <option key={s.value} value={s.value}>{s.label}</option>)}
      </select>
      {failed && <p className="mt-1 text-xs font-medium text-red-600">Could not save. Try again.</p>}
    </div>
  )
}
