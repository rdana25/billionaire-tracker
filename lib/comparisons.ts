export interface ComparisonData {
  countryName: string
  countryGDP: number
  countryRatio: number
  yachts: number
  stockCompany: string
  stockMarketCap: number
  stockBuyouts: number
  larryPageNetWorth: number
  spreadAbsolute: number
  spreadPercent: number
}

const COUNTRY_GDPS = [
  { name: 'Ivory Coast', gdp: 70_000_000_000 },
  { name: 'Luxembourg', gdp: 86_000_000_000 },
  { name: 'Kenya', gdp: 118_000_000_000 },
  { name: 'Slovakia', gdp: 133_000_000_000 },
  { name: 'Hungary', gdp: 210_000_000_000 },
  { name: 'New Zealand', gdp: 252_000_000_000 },
  { name: 'Portugal', gdp: 280_000_000_000 },
  { name: 'Finland', gdp: 309_000_000_000 },
  { name: 'Chile', gdp: 330_000_000_000 },
  { name: 'Czech Republic', gdp: 340_000_000_000 },
  { name: 'Romania', gdp: 351_000_000_000 },
  { name: 'Nigeria', gdp: 362_000_000_000 },
  { name: 'South Africa', gdp: 373_000_000_000 },
  { name: 'Pakistan', gdp: 380_000_000_000 },
  { name: 'Egypt', gdp: 396_000_000_000 },
  { name: 'Philippines', gdp: 405_000_000_000 },
  { name: 'Malaysia', gdp: 412_000_000_000 },
  { name: 'Vietnam', gdp: 430_000_000_000 },
  { name: 'Denmark', gdp: 432_000_000_000 },
  { name: 'Bangladesh', gdp: 460_000_000_000 },
  { name: 'Norway', gdp: 482_000_000_000 },
  { name: 'Singapore', gdp: 490_000_000_000 },
  { name: 'Thailand', gdp: 530_000_000_000 },
  { name: 'UAE', gdp: 530_000_000_000 },
  { name: 'Sweden', gdp: 590_000_000_000 },
  { name: 'Argentina', gdp: 621_000_000_000 },
  { name: 'Poland', gdp: 750_000_000_000 },
  { name: 'Turkey', gdp: 1_100_000_000_000 },
  { name: 'Mexico', gdp: 1_320_000_000_000 },
  { name: 'Spain', gdp: 1_580_000_000_000 },
  { name: 'South Korea', gdp: 1_710_000_000_000 },
  { name: 'Australia', gdp: 1_690_000_000_000 },
  { name: 'Russia', gdp: 1_900_000_000_000 },
  { name: 'Canada', gdp: 2_100_000_000_000 },
  { name: 'Italy', gdp: 2_190_000_000_000 },
  { name: 'France', gdp: 2_920_000_000_000 },
  { name: 'United Kingdom', gdp: 3_070_000_000_000 },
  { name: 'Germany', gdp: 4_080_000_000_000 },
  { name: 'Japan', gdp: 4_230_000_000_000 },
  { name: 'India', gdp: 3_730_000_000_000 },
  { name: 'China', gdp: 17_700_000_000_000 },
  { name: 'United States', gdp: 27_400_000_000_000 },
]

const STOCKS = [
  { company: 'Snap', marketCap: 15_000_000_000 },
  { company: 'Pinterest', marketCap: 20_000_000_000 },
  { company: 'Twitter / X', marketCap: 44_000_000_000 },
  { company: 'Ford Motor Co.', marketCap: 47_000_000_000 },
  { company: 'General Motors', marketCap: 55_000_000_000 },
  { company: 'Nike', marketCap: 70_000_000_000 },
  { company: 'Spotify', marketCap: 80_000_000_000 },
  { company: 'Airbnb', marketCap: 88_000_000_000 },
  { company: 'Starbucks', marketCap: 92_000_000_000 },
  { company: 'Boeing', marketCap: 95_000_000_000 },
  { company: 'Uber', marketCap: 148_000_000_000 },
  { company: 'Goldman Sachs', marketCap: 182_000_000_000 },
  { company: 'Disney', marketCap: 200_000_000_000 },
  { company: 'AMD', marketCap: 242_000_000_000 },
  { company: 'Coca-Cola', marketCap: 278_000_000_000 },
  { company: 'Netflix', marketCap: 310_000_000_000 },
]

const SUPERYACHT_PRICE = 500_000_000
export const LARRY_PAGE_NET_WORTH = 303_000_000_000  // June 2026, Forbes/Bloomberg

function findCountry(netWorth: number) {
  let best = COUNTRY_GDPS[0]
  let bestDiff = Math.abs(netWorth - COUNTRY_GDPS[0].gdp)
  for (const c of COUNTRY_GDPS) {
    const diff = Math.abs(netWorth - c.gdp)
    if (diff < bestDiff) { bestDiff = diff; best = c }
  }
  return best
}

function findStock(netWorth: number) {
  // Prefer ratio between 2–8: dramatic but still makes sense
  let best = STOCKS[0]
  let bestScore = Infinity
  for (const s of STOCKS) {
    const ratio = netWorth / s.marketCap
    const score = ratio >= 2 && ratio <= 8 ? 0 : Math.min(Math.abs(ratio - 2), Math.abs(ratio - 8))
    if (score < bestScore) { bestScore = score; best = s }
  }
  return best
}

export function getComparisons(netWorth: number): ComparisonData {
  const country = findCountry(netWorth)
  const stock = findStock(netWorth)
  const spread = netWorth - LARRY_PAGE_NET_WORTH
  return {
    countryName: country.name,
    countryGDP: country.gdp,
    countryRatio: netWorth / country.gdp,
    yachts: Math.floor(netWorth / SUPERYACHT_PRICE),
    stockCompany: stock.company,
    stockMarketCap: stock.marketCap,
    stockBuyouts: Math.floor(netWorth / stock.marketCap),
    larryPageNetWorth: LARRY_PAGE_NET_WORTH,
    spreadAbsolute: spread,
    spreadPercent: (spread / LARRY_PAGE_NET_WORTH) * 100,
  }
}

export function formatShort(n: number): string {
  if (Math.abs(n) >= 1_000_000_000_000) return `$${(n / 1e12).toFixed(1)}T`
  if (Math.abs(n) >= 1_000_000_000) return `$${(n / 1e9).toFixed(0)}B`
  if (Math.abs(n) >= 1_000_000) return `$${(n / 1e6).toFixed(0)}M`
  return `$${n.toLocaleString()}`
}
