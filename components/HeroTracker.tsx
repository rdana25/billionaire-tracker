'use client'

import { useState } from 'react'
import { Billionaire, formatChange } from '@/lib/billionaires'
import { NumberRoller } from './NumberRoller'
import { LiveDot } from './LiveDot'

// Circular avatar — shows real photo if imageUrl is provided, otherwise shows
// a monogram initial. Swap in your own photos via public/profiles/{id}.jpg
function Avatar({ name, imageUrl, size }: { name: string; imageUrl?: string; size: number }) {
  const [failed, setFailed] = useState(false)
  const initial = name.charAt(0)

  const ring: React.CSSProperties = {
    width: size,
    height: size,
    borderRadius: '50%',
    overflow: 'hidden',
    border: '1px solid rgba(255,255,255,0.07)',
    flexShrink: 0,
  }

  if (imageUrl && !failed) {
    return (
      <div style={ring}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={imageUrl}
          alt={name}
          width={size}
          height={size}
          style={{
            objectFit: 'cover',
            objectPosition: 'center top',
            width: '100%',
            height: '100%',
            filter: 'grayscale(10%)',
          }}
          onError={() => setFailed(true)}
        />
      </div>
    )
  }

  return (
    <div
      style={{
        ...ring,
        background: '#0c0c0c',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: 'var(--font-space-mono)',
        fontSize: size * 0.34,
        color: '#555',
        fontWeight: 700,
      }}
    >
      {initial}
    </div>
  )
}

interface Props {
  billionaire: Billionaire
}

export function HeroTracker({ billionaire }: Props) {
  const isUp = billionaire.change >= 0
  const changeColor = isUp ? '#00ff87' : '#ff3b30'

  return (
    <section
      className="relative flex flex-col items-center justify-center px-4 text-center"
      style={{ minHeight: '100dvh' }}
    >
      {/* Top bar */}
      <div
        className="absolute top-0 left-0 right-0 flex items-center justify-between px-6 py-4"
        style={{ borderBottom: '1px solid #0d0d0d' }}
      >
        <span className="font-mono text-[10px] tracking-[0.3em] uppercase" style={{ color: '#333' }}>
          Wealth Tracker
        </span>
        <div className="flex items-center gap-2">
          <LiveDot size={5} />
          <span className="font-mono text-[10px] tracking-[0.2em] uppercase" style={{ color: '#333' }}>
            Live
          </span>
        </div>
      </div>

      {/* Center stack */}
      <div className="flex flex-col items-center gap-5">
        {/* Profile photo */}
        <Avatar name={billionaire.name} imageUrl={billionaire.imageUrl} size={88} />

        {/* Name + source */}
        <div className="flex flex-col items-center gap-1">
          <p className="font-mono text-[11px] tracking-[0.4em] uppercase" style={{ color: '#666' }}>
            {billionaire.name}
          </p>
          <p className="font-mono text-[9px] tracking-[0.25em] uppercase" style={{ color: '#333' }}>
            {billionaire.source}
          </p>
        </div>

        {/* Giant rolling number */}
        <div className="font-mono font-bold" style={{ fontSize: 'clamp(1.3rem, 3.8vw, 4.2rem)' }}>
          <NumberRoller value={billionaire.netWorth} />
        </div>

        {/* Change + live label */}
        <div className="flex flex-col items-center gap-2">
          <p className="font-mono text-xs sm:text-sm" style={{ color: changeColor }}>
            {isUp ? '▲' : '▼'} {formatChange(billionaire.change)} in the last 30s
          </p>
          <div className="flex items-center gap-2">
            <LiveDot size={5} color={changeColor} />
            <p className="font-mono text-[10px] tracking-[0.3em] uppercase" style={{ color: '#444' }}>
              Net Worth · Live
            </p>
          </div>
        </div>
      </div>

      {/* Scroll cue */}
      <div className="absolute bottom-8 flex flex-col items-center gap-2" style={{ color: '#282828' }}>
        <p className="font-mono text-[9px] tracking-[0.35em] uppercase">The Wealthiest</p>
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="animate-bounce"
        >
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </div>
    </section>
  )
}
