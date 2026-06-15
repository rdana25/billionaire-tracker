export interface Billionaire {
  id: string
  name: string
  netWorth: number
  change: number
  changePercent: number
  source: string
  rank: number
  imageUrl?: string
}

interface BillionaireWithMeta extends Billionaire {
  volatility: number
}

// ─── Sources: Forbes Real-Time & Bloomberg Billionaires, June 2026 ───────────
// Elon reached $1.1T+ on June 12 2026 when SpaceX IPO'd on Nasdaq.
// Update these values any time from lib/billionaires.ts — no other file to touch.
const WP = (file: string) =>
  `https://en.wikipedia.org/w/index.php?title=Special:Redirect/file/${file}&width=240`

export const SEED_BILLIONAIRES: BillionaireWithMeta[] = [
  {
    id: 'elon-musk',
    rank: 1,
    name: 'Elon Musk',
    netWorth: 1_300_000_000_000,   // $1.3T per Forbes Real-Time (Jun 15 2026)
    change: 0,
    changePercent: 0,
    source: 'Tesla, SpaceX, xAI, X',
    volatility: 0.004,
    imageUrl: WP('Elon_Musk_Royal_Society_%28crop2%29.jpg'),
  },
  {
    id: 'larry-page',
    rank: 2,
    name: 'Larry Page',
    netWorth: 303_000_000_000,     // ~$303B (Alphabet / AI boom)
    change: 0,
    changePercent: 0,
    source: 'Alphabet, Google',
    volatility: 0.003,
    imageUrl: WP('Larry_Page_in_the_European_Parliament%2C_17.06.2009_%28cropped%29.jpg'),
  },
  {
    id: 'larry-ellison',
    rank: 3,
    name: 'Larry Ellison',
    netWorth: 298_000_000_000,     // ~$298B (Oracle cloud / AI)
    change: 0,
    changePercent: 0,
    source: 'Oracle',
    volatility: 0.0028,
    imageUrl: WP('Larry_Ellison_2013_%28cropped%29.jpg'),
  },
  {
    id: 'sergey-brin',
    rank: 4,
    name: 'Sergey Brin',
    netWorth: 279_000_000_000,     // ~$279B (Alphabet)
    change: 0,
    changePercent: 0,
    source: 'Alphabet, Google',
    volatility: 0.003,
    imageUrl: WP('Sergey_Brin_cropped.jpg'),
  },
  {
    id: 'jeff-bezos',
    rank: 5,
    name: 'Jeff Bezos',
    netWorth: 261_000_000_000,     // ~$261B (Amazon)
    change: 0,
    changePercent: 0,
    source: 'Amazon',
    volatility: 0.0025,
    imageUrl: WP('Jeff_Bezos_visits_LAAFB_SMC_%28EL-2012-000SLC%29_%28cropped%29.jpg'),
  },
  {
    id: 'mark-zuckerberg',
    rank: 6,
    name: 'Mark Zuckerberg',
    netWorth: 242_000_000_000,     // ~$242B (Meta / AI)
    change: 0,
    changePercent: 0,
    source: 'Meta',
    volatility: 0.003,
    imageUrl: WP('Mark_Zuckerberg_F8_2019_Keynote_%2832830578717%29_%28cropped%29.jpg'),
  },
  {
    id: 'jensen-huang',
    rank: 7,
    name: 'Jensen Huang',
    netWorth: 226_000_000_000,     // ~$226B (NVIDIA)
    change: 0,
    changePercent: 0,
    source: 'NVIDIA',
    volatility: 0.005,
    imageUrl: WP('Jensen_Huang_at_Computex_2024_Keynote_%28cropped%29.jpg'),
  },
  {
    id: 'bill-gates',
    rank: 8,
    name: 'Bill Gates',
    netWorth: 165_000_000_000,     // ~$165B (Microsoft / Cascade)
    change: 0,
    changePercent: 0,
    source: 'Microsoft, Cascade Investments',
    volatility: 0.0018,
    imageUrl: WP('Bill_Gates_2018.jpg'),
  },
  {
    id: 'warren-buffett',
    rank: 9,
    name: 'Warren Buffett',
    netWorth: 158_000_000_000,     // ~$158B (Berkshire)
    change: 0,
    changePercent: 0,
    source: 'Berkshire Hathaway',
    volatility: 0.0015,
    imageUrl: WP('Warren_Buffett_KU_Visit.jpg'),
  },
  {
    id: 'steve-ballmer',
    rank: 10,
    name: 'Steve Ballmer',
    netWorth: 136_000_000_000,     // ~$136B (Microsoft)
    change: 0,
    changePercent: 0,
    source: 'Microsoft',
    volatility: 0.002,
    imageUrl: WP('Steve_Ballmer_at_CES_2010_cropped.jpg'),
  },
]

export function simulateTick(current: Billionaire[]): Billionaire[] {
  return current.map(b => {
    const meta = SEED_BILLIONAIRES.find(s => s.id === b.id)
    const volatility = meta?.volatility ?? 0.002
    const randomFactor = (Math.random() - 0.485) * volatility
    const newNetWorth = Math.round(b.netWorth * (1 + randomFactor))
    const change = newNetWorth - b.netWorth
    const changePercent = (change / b.netWorth) * 100
    return { ...b, netWorth: newNetWorth, change, changePercent }
  })
}

export function formatAbbreviated(value: number): string {
  if (value >= 1_000_000_000_000) return `$${(value / 1_000_000_000_000).toFixed(2)}T`
  if (value >= 1_000_000_000) return `$${(value / 1_000_000_000).toFixed(1)}B`
  return `$${(value / 1_000_000).toFixed(0)}M`
}

export function formatChange(change: number): string {
  const abs = Math.abs(change)
  const sign = change >= 0 ? '+' : '-'
  if (abs >= 1_000_000_000) return `${sign}$${(abs / 1_000_000_000).toFixed(2)}B`
  if (abs >= 1_000_000) return `${sign}$${(abs / 1_000_000).toFixed(1)}M`
  return `${sign}$${abs.toLocaleString('en-US')}`
}

export function getInitialBillionaires(): Billionaire[] {
  return SEED_BILLIONAIRES.map(({ volatility: _v, ...b }) => b)
}
