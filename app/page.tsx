'use client'

import { useState, useEffect, useCallback } from 'react'
import { HeroTracker } from '@/components/HeroTracker'
import { BillionaireRow } from '@/components/BillionaireRow'
import { WealthTicker } from '@/components/WealthTicker'
import { getInitialBillionaires, simulateTick, type Billionaire } from '@/lib/billionaires'

const TICK_MS = 15_000

export default function Page() {
  const [billionaires, setBillionaires] = useState<Billionaire[]>(getInitialBillionaires)
  const [time, setTime] = useState<string>('')

  const tick = useCallback(() => {
    setBillionaires(prev => simulateTick(prev))
    setTime(
      new Date().toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
      })
    )
  }, [])

  useEffect(() => {
    setTime(
      new Date().toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
      })
    )

    const first = setTimeout(tick, 2000)
    const interval = setInterval(tick, TICK_MS)

    let cleanup: (() => void) | undefined
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL
    const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

    if (url && key) {
      import('@supabase/supabase-js').then(({ createClient }) => {
        const client = createClient(url, key)
        const channel = client
          .channel('billionaires-live')
          .on(
            'postgres_changes',
            { event: 'UPDATE', schema: 'public', table: 'billionaires' },
            payload => {
              setBillionaires(prev =>
                prev.map(b => (b.id === payload.new.id ? { ...b, ...payload.new } : b))
              )
            }
          )
          .subscribe()
        cleanup = () => { channel.unsubscribe() }
      })
    }

    return () => {
      clearTimeout(first)
      clearInterval(interval)
      cleanup?.()
    }
  }, [tick])

  const elon = billionaires[0]
  const ticker = billionaires.slice(1) // ranks 2–10 for the bottom scroll

  return (
    // pb-9 = 36px ticker height so content isn't hidden behind it
    <main className="pb-9">
      {/* Hero — Elon Musk, full viewport */}
      <HeroTracker billionaire={elon} />

      {/* Top 10 list */}
      <section
        className="max-w-2xl mx-auto px-4 sm:px-6 pb-24"
        style={{ borderTop: '1px solid #0d0d0d' }}
      >
        <div className="flex items-center justify-between py-6">
          <p
            className="font-mono text-[10px] tracking-[0.35em] uppercase"
            style={{ color: '#444' }}
          >
            The Wealthiest
          </p>
          {time && (
            <p className="font-mono text-[10px] tracking-wider" style={{ color: '#333' }}>
              {time}
            </p>
          )}
        </div>

        {billionaires.map((b, i) => (
          <BillionaireRow key={b.id} billionaire={b} rank={i + 1} />
        ))}

        <p
          className="font-mono text-[10px] text-center mt-12 leading-relaxed"
          style={{ color: '#252525' }}
        >
          Estimates based on Forbes / Bloomberg public data · Simulated in real time
          <br />
          Not financial advice · To update values edit{' '}
          <code className="text-[#333]">lib/billionaires.ts</code>
        </p>
      </section>

      {/* Fixed bottom ticker — ranks 2–10 scrolling right to left */}
      <WealthTicker billionaires={ticker} />
    </main>
  )
}
