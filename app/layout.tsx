import type { Metadata } from 'next'
import { Geist, Space_Mono } from 'next/font/google'
import './globals.css'

const geist = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
})

const spaceMono = Space_Mono({
  weight: ['400', '700'],
  variable: '--font-space-mono',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  title: 'Wealth Tracker — Live Billionaire Net Worth',
  description:
    'Live real-time tracker of the world\'s wealthiest people. Full numbers, updated every 30 seconds.',
  openGraph: {
    title: 'Wealth Tracker',
    description: 'Watch billionaire wealth move in real time. Full numbers, no abbreviations.',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${geist.variable} ${spaceMono.variable}`}>
      <body>{children}</body>
    </html>
  )
}
