'use client'

import { ComparisonData, formatShort } from '@/lib/comparisons'

interface Props {
  data: ComparisonData
  name: string
}

interface CardProps {
  label: string
  headline: string
  sub: string
  detail: string
}

function Card({ label, headline, sub, detail }: CardProps) {
  return (
    <div
      className="rounded-lg p-4 border flex flex-col gap-1"
      style={{ backgroundColor: '#040404', borderColor: '#1c1c1c' }}
    >
      <span
        className="text-[10px] tracking-[0.22em] uppercase font-mono"
        style={{ color: '#444' }}
      >
        {label}
      </span>
      <span className="text-base font-bold text-white leading-snug">{headline}</span>
      <span className="text-sm" style={{ color: '#888' }}>{sub}</span>
      <span className="text-[11px] mt-0.5" style={{ color: '#444' }}>{detail}</span>
    </div>
  )
}

export function ComparisonCards({ data, name }: Props) {
  const isRicherThanLarry = data.spreadAbsolute >= 0
  const spreadSign = isRicherThanLarry ? '+' : ''

  return (
    <div className="grid grid-cols-2 gap-2.5">
      <Card
        label="Sovereign GDP"
        headline={data.countryName}
        sub={
          data.countryRatio >= 1
            ? `${data.countryRatio.toFixed(1)}× the entire GDP`
            : `${Math.round(data.countryRatio * 100)}% of the GDP`
        }
        detail={`${data.countryName} GDP ≈ ${formatShort(data.countryGDP)}`}
      />
      <Card
        label="Superyachts"
        headline={`${data.yachts.toLocaleString()} yachts`}
        sub="at $500M per vessel"
        detail="Bezos's Koru cost ~$500M"
      />
      <Card
        label="Market Power"
        headline={data.stockCompany}
        sub={`Buy it ${data.stockBuyouts}× over`}
        detail={`Market cap ≈ ${formatShort(data.stockMarketCap)}`}
      />
      <Card
        label="vs Larry Page"
        headline={`${spreadSign}${formatShort(data.spreadAbsolute)}`}
        sub={`${Math.abs(data.spreadPercent).toFixed(1)}% ${isRicherThanLarry ? 'more' : 'less'} than Page`}
        detail={`Larry Page ≈ ${formatShort(data.larryPageNetWorth)}`}
      />
    </div>
  )
}
