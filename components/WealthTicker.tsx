'use client'

import { Billionaire, formatAbbreviated } from '@/lib/billionaires'

interface Props {
  // The top 9 (everyone except Elon who has the full hero)
  billionaires: Billionaire[]
}

function TickerItem({ b }: { b: Billionaire }) {
  const isUp = b.change >= 0
  const changeColor = isUp ? '#00ff87' : '#ff3b30'

  return (
    <span
      className="inline-flex items-center gap-3 flex-shrink-0"
      style={{ paddingRight: '3.5rem' }}
    >
      {/* Rank */}
      <span className="font-mono text-[10px]" style={{ color: '#2a2a2a' }}>
        #{b.rank}
      </span>

      {/* Name */}
      <span className="font-mono text-[11px] tracking-[0.1em] uppercase" style={{ color: '#666' }}>
        {b.name}
      </span>

      {/* Net worth */}
      <span className="font-mono text-[12px] font-bold" style={{ color: '#999' }}>
        {formatAbbreviated(b.netWorth)}
      </span>

      {/* Change */}
      <span className="font-mono text-[10px]" style={{ color: changeColor }}>
        {isUp ? '▲' : '▼'} {Math.abs(b.changePercent).toFixed(3)}%
      </span>

      {/* Separator */}
      <span style={{ color: '#1c1c1c', marginLeft: '0.5rem' }}>·</span>
    </span>
  )
}

export function WealthTicker({ billionaires }: Props) {
  if (!billionaires.length) return null

  // Duplicate the list so the scroll loop is seamless
  const items = [...billionaires, ...billionaires, ...billionaires]

  return (
    <div
      className="fixed bottom-0 left-0 right-0 overflow-hidden"
      style={{
        height: '36px',
        background: '#000',
        borderTop: '1px solid #111',
        zIndex: 50,
      }}
      aria-label="Live wealth ticker"
    >
      {/* Pause on hover */}
      <div
        className="flex items-center h-full ticker-track"
        style={{ willChange: 'transform' }}
      >
        {items.map((b, i) => (
          <TickerItem key={`${b.id}-${i}`} b={b} />
        ))}
      </div>
    </div>
  )
}
