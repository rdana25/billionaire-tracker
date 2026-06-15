'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Billionaire, formatAbbreviated, formatChange } from '@/lib/billionaires'
import { getComparisons } from '@/lib/comparisons'
import { NumberRoller } from './NumberRoller'
import { LiveDot } from './LiveDot'
import { ComparisonCards } from './ComparisonCards'

interface Props {
  billionaire: Billionaire
  rank: number
}

export function BillionaireRow({ billionaire, rank }: Props) {
  const [open, setOpen] = useState(false)
  const isUp = billionaire.change >= 0
  const changeColor = isUp ? '#00ff87' : '#ff3b30'
  const comparisons = getComparisons(billionaire.netWorth)

  return (
    <div style={{ borderBottom: '1px solid #111' }}>
      {/* Row button */}
      <button
        onClick={() => setOpen(v => !v)}
        className="w-full flex items-center gap-3 py-4 text-left group"
        style={{ background: 'none', border: 'none', cursor: 'pointer' }}
      >
        {/* Rank */}
        <span
          className="font-mono text-xs w-5 text-right flex-shrink-0 select-none"
          style={{ color: '#3a3a3a' }}
        >
          {rank}
        </span>

        {/* Live dot */}
        <LiveDot size={6} />

        {/* Name */}
        <span className="flex-1 text-white text-sm sm:text-base font-medium tracking-tight">
          {billionaire.name}
        </span>

        {/* Change % — hidden on small screens */}
        <span
          className="hidden sm:block font-mono text-xs flex-shrink-0"
          style={{ color: changeColor, minWidth: '6ch', textAlign: 'right' }}
        >
          {isUp ? '▲' : '▼'} {Math.abs(billionaire.changePercent).toFixed(3)}%
        </span>

        {/* Abbreviated net worth */}
        <span
          className="font-mono text-sm sm:text-base font-bold flex-shrink-0"
          style={{ color: '#fff', minWidth: '7ch', textAlign: 'right' }}
        >
          {formatAbbreviated(billionaire.netWorth)}
        </span>

        {/* Expand arrow */}
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#333"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={{
            flexShrink: 0,
            transition: 'transform 0.25s ease',
            transform: open ? 'rotate(180deg)' : 'rotate(0deg)',
          }}
        >
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </button>

      {/* Expanded panel */}
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="panel"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.4, 0, 0.2, 1] }}
            style={{ overflow: 'hidden' }}
          >
            <div className="pb-6 pl-8">
              {/* Full rolling number */}
              <div className="mb-4">
                <p
                  className="font-mono text-[10px] tracking-[0.25em] uppercase mb-2"
                  style={{ color: '#444' }}
                >
                  Net Worth · Live
                </p>
                <div
                  className="font-mono font-bold"
                  style={{ fontSize: 'clamp(1rem, 2.5vw, 1.8rem)' }}
                >
                  <NumberRoller value={billionaire.netWorth} />
                </div>
                <p
                  className="font-mono text-xs mt-1.5"
                  style={{ color: changeColor }}
                >
                  {isUp ? '▲' : '▼'} {formatChange(billionaire.change)} in the last 30s
                </p>
              </div>

              {/* Comparison cards */}
              <ComparisonCards data={comparisons} name={billionaire.name} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
