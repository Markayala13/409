import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Archivo_Black, Barlow, Oswald } from 'next/font/google'
import './globals.css'

const archivo = Archivo_Black({ weight: '400', subsets: ['latin'], variable: '--font-archivo' })
const oswald = Oswald({ subsets: ['latin'], variable: '--font-oswald' })
const barlow = Barlow({ weight: ['300', '400', '500', '600', '700'], subsets: ['latin'], variable: '--font-barlow' })
const description = 'Professional cabinet installation, assembly, and countertops — done right by a team with 20 years of experience. No guesswork, no surprises: get your free estimate today and know exactly what your project needs.'

export const metadata: Metadata = {
  title: 'Kitchen Cabinets — Installation in 3 Days | Free Estimates | 818.256.0746',
  description,
  generator: 'v0.app',
  openGraph: { title: 'Kitchen Cabinets — Installation in 3 Days', description, type: 'website', images: ['/images/kitchen-hero.png'] },
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#0B0B0B',
  width: 'device-width',
  initialScale: 1,
  userScalable: true,
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="dark bg-background">
      <body className={`${archivo.variable} ${oswald.variable} ${barlow.variable} font-body antialiased`}>
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
