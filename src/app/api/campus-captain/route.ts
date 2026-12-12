import { NextResponse } from 'next/server'
import { ZodError } from 'zod'
import { prisma } from '@/lib/prisma'
import { captainSchema } from '@/lib/validation/campus-captain'
import { getClientIp, hashIp, isCaptainRateLimited } from '@/lib/rate-limit'
import { sendCaptainConfirmation } from '@/lib/mail'

function fieldErrorsFromZod(err: ZodError): Record<string, string> {
  const fieldErrors: Record<string, string> = {}
  for (const issue of err.issues) {
    const key = issue.path.join('.') || '_root'
    if (!fieldErrors[key]) fieldErrors[key] = issue.message
  }
  return fieldErrors
}

export async function POST(request: Request): Promise<NextResponse> {
  const ipHash = hashIp(getClientIp(request))

  if (await isCaptainRateLimited(ipHash)) {
    return NextResponse.json({ error: 'RATE_LIMITED' }, { status: 429 })
  }

  let raw: unknown
  try {
    raw = await request.json()
  } catch {
    return NextResponse.json({ error: 'INVALID_JSON' }, { status: 400 })
  }

  const parsed = captainSchema.safeParse(raw)
  if (!parsed.success) {
    return NextResponse.json({ error: 'VALIDATION_ERROR', fieldErrors: fieldErrorsFromZod(parsed.error) }, { status: 400 })
  }

  // A filled honeypot is a bot: answer as if it worked, but save nothing.
  if (parsed.data.honeypot) {
    return NextResponse.json({ id: 'ok', status: 'ok' }, { status: 201 })
  }

  const data = parsed.data

  // The save is the durability point; the confirmation email after it must never undo it.
  const application = await prisma.campusCaptainApplication.create({
    data: {
      fullName: data.fullName,
      collegeName: data.collegeName,
      courseAndYear: data.courseAndYear,
      city: data.city as never,
      whatsapp: data.whatsapp,
      email: data.email,
      instagram: data.instagram.replace(/^@/, '') || null,
      clubs: data.clubs || null,
      studentsReach: data.studentsReach as never,
      organisedBefore: data.organisedBefore || null,
      tripInterests: data.tripInterests,
      hoursPerWeek: data.hoursPerWeek as never,
      whyCaptain: data.whyCaptain,
      agreedGuidelines: true,
      ipHash,
    },
  })

  try {
    await sendCaptainConfirmation({ applicantName: data.fullName, applicantEmail: data.email })
    await prisma.campusCaptainApplication.update({ where: { id: application.id }, data: { emailStatus: 'SENT', emailSentAt: new Date() } })
  } catch (err) {
    console.error('Confirmation email failed for campus captain application', application.id, err)
    await prisma.campusCaptainApplication.update({
      where: { id: application.id },
      data: { emailStatus: 'FAILED', emailError: err instanceof Error ? err.message : String(err) },
    })
  }

  return NextResponse.json({ id: application.id, status: 'ok' }, { status: 201 })
}
