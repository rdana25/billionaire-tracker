import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'
import { SEED_BILLIONAIRES, simulateTick, type Billionaire } from '@/lib/billionaires'

// Called by Vercel Cron every minute (configurable in vercel.json)
export async function GET(request: NextRequest) {
  const auth = request.headers.get('authorization')
  if (auth !== `Bearer ${process.env.CRON_SECRET}`) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.SUPABASE_SERVICE_ROLE_KEY) {
    return NextResponse.json({ error: 'Supabase not configured' }, { status: 500 })
  }

  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.SUPABASE_SERVICE_ROLE_KEY
  )

  const { data: existing } = await supabase.from('billionaires').select('*')

  let current: Billionaire[]

  if (!existing || existing.length === 0) {
    // First run — seed the table
    current = SEED_BILLIONAIRES.map(({ volatility: _v, ...b }) => b)
    await supabase.from('billionaires').insert(current)
  } else {
    current = existing as Billionaire[]
  }

  const updated = simulateTick(current)

  const { error } = await supabase.from('billionaires').upsert(
    updated.map(b => ({ ...b, updated_at: new Date().toISOString() }))
  )

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }

  return NextResponse.json({ ok: true, updated: updated.length, ts: new Date().toISOString() })
}
