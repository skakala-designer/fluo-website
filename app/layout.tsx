import type { Metadata } from 'next'
import { Anton, Space_Grotesk } from 'next/font/google'
import './globals.css'

const anton = Anton({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-anton',
  display: 'swap',
})

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['300', '400', '500'],
  variable: '--font-space',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'FLUO — Retail Design Studio',
  description: 'We design retail. People buy shit. That\'s the whole thing.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${anton.variable} ${spaceGrotesk.variable}`}>{children}</body>
    </html>
  )
}
