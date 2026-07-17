import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Archivo_Black, Barlow, Fraunces, Oswald } from 'next/font/google'
import './globals.css'

const archivo = Archivo_Black({ weight: '400', subsets: ['latin'], variable: '--font-archivo' })
const oswald = Oswald({ subsets: ['latin'], variable: '--font-oswald' })
const barlow = Barlow({ weight: ['300', '400', '500', '600', '700'], subsets: ['latin'], variable: '--font-barlow' })
const fraunces = Fraunces({ weight: ['300', '400', '500', '600'], style: ['normal', 'italic'], subsets: ['latin'], variable: '--font-fraunces' })
const description = 'Full-service home remodeling and repairs in Southeast Texas — carpentry, painting, tile, roofing, siding, framing, concrete & more. Bonded & insured. Free estimates. Call (409) 433-0049.'

export const metadata: Metadata = {
  metadataBase: new URL(process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : 'http://localhost:3000'),
  title: '409 Remodeling, LLC — Home Remodeling & Repairs | Free Estimates | (409) 433-0049',
  description,
  generator: 'v0.app',
  openGraph: { title: '409 Remodeling, LLC — Home Remodeling & Repairs', description, type: 'website', images: ['/images/r-flyer.jpg'] },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#17265c',
  width: 'device-width',
  initialScale: 1,
  userScalable: true,
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="bg-background">
      <body className={`${archivo.variable} ${oswald.variable} ${barlow.variable} ${fraunces.variable} font-body antialiased`}>
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
