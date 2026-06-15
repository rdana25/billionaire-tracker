'use client'

import { motion } from 'framer-motion'
import { useMemo } from 'react'

// Slot height — slightly above 1em prevents top/bottom glyph clipping
const H = 1.08

function RollingDigit({ digit }: { digit: number }) {
  return (
    <span
      style={{
        display: 'block',
        overflow: 'hidden',
        height: `${H}em`,
        width: '1ch',      // exact monospace character width
        position: 'relative',
        flexShrink: 0,
      }}
    >
      <motion.span
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          display: 'flex',
          flexDirection: 'column',
        }}
        animate={{ y: `${-digit * H}em` }}
        transition={{ type: 'spring', stiffness: 105, damping: 20, mass: 0.55 }}
      >
        {Array.from({ length: 10 }, (_, i) => (
          <span
            key={i}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              height: `${H}em`,
              flexShrink: 0,
              lineHeight: 1,
            }}
          >
            {i}
          </span>
        ))}
      </motion.span>
    </span>
  )
}

interface NumberRollerProps {
  value: number
  className?: string
  showDollar?: boolean
}

export function NumberRoller({ value, className = '', showDollar = true }: NumberRollerProps) {
  // Key digits from the right so rolling animations stay stable across
  // digit-count changes (e.g. the "ones" slot is always key d0)
  const chars = useMemo(() => {
    const intVal = Math.floor(Math.abs(value))
    const digits = intVal.toString().split('').reverse()
    const result: { char: string; key: string }[] = []

    digits.forEach((d, i) => {
      result.unshift({ char: d, key: `d${i}` })
      if ((i + 1) % 3 === 0 && i < digits.length - 1) {
        result.unshift({ char: ',', key: `c${i}` })
      }
    })

    return result
  }, [value])

  return (
    <span
      className={`inline-flex items-start ${className}`}
      aria-label={`$${Math.floor(value).toLocaleString('en-US')}`}
    >
      {showDollar && (
        // Dollar sign — same width as a digit in monospace
        <span
          style={{
            display: 'block',
            width: '1ch',
            height: `${H}em`,
            lineHeight: `${H}em`,
            textAlign: 'center',
            flexShrink: 0,
          }}
        >
          $
        </span>
      )}
      {chars.map(({ char, key }) =>
        char === ',' ? (
          // Comma — full 1ch width matches monospace advance width exactly
          <span
            key={key}
            style={{
              display: 'block',
              width: '1ch',
              height: `${H}em`,
              lineHeight: `${H}em`,
              textAlign: 'center',
              flexShrink: 0,
            }}
          >
            ,
          </span>
        ) : (
          <RollingDigit key={key} digit={parseInt(char)} />
        )
      )}
    </span>
  )
}
