import { NextResponse } from 'next/server'
import { getAllLeads, getStats } from '@/lib/store'

export async function GET() {
  const leads = getAllLeads()
  const stats = getStats()
  return NextResponse.json({ leads, stats })
}
