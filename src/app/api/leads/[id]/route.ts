import { NextRequest, NextResponse } from 'next/server'
import { getLead, updateLead } from '@/lib/store'

export async function GET(_req: NextRequest, { params }: { params: { id: string } }) {
  const lead = getLead(params.id)
  if (!lead) return NextResponse.json({ error: 'Not found' }, { status: 404 })
  return NextResponse.json(lead)
}

export async function PATCH(req: NextRequest, { params }: { params: { id: string } }) {
  const updates = await req.json()
  const updated = updateLead(params.id, updates)
  if (!updated) return NextResponse.json({ error: 'Not found' }, { status: 404 })
  return NextResponse.json(updated)
}
