import type { Metadata } from 'next'
import { League_Spartan } from 'next/font/google'
import './globals.css'

const spartan = League_Spartan({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-spartan',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'FLUO — Retail Design Studio',
  description: 'Premium retail experiences and spatial design for brands that demand excellence.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={spartan.variable}>{children}</body>
    </html>
  )
}
