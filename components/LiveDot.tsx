'use client'

export function LiveDot({ size = 8, color = '#00ff87' }: { size?: number; color?: string }) {
  return (
    <span
      className="relative inline-flex"
      style={{ width: size, height: size, flexShrink: 0 }}
    >
      <span
        className="absolute inline-flex rounded-full animate-ping"
        style={{
          width: size,
          height: size,
          backgroundColor: color,
          opacity: 0.45,
        }}
      />
      <span
        className="relative inline-flex rounded-full"
        style={{ width: size, height: size, backgroundColor: color }}
      />
    </span>
  )
}
