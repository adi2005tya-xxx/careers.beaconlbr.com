import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { statusUpdateSchema } from '@/lib/validation/application'

// Admin only (gated by src/proxy.ts). Same status flow as the internship applications.
export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }): Promise<NextResponse> {
  const { id } = await params
  const body = await request.json().catch(() => null)
  const parsed = statusUpdateSchema.safeParse(body)
  if (!parsed.success) return NextResponse.json({ error: 'VALIDATION_ERROR' }, { status: 400 })

  try {
    const updated = await prisma.campusCaptainApplication.update({ where: { id }, data: { status: parsed.data.status }, select: { id: true, status: true } })
    return NextResponse.json(updated)
  } catch {
    return NextResponse.json({ error: 'NOT_FOUND' }, { status: 404 })
  }
}
