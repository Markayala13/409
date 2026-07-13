import { LandingPage } from '@/components/landing-page'

export default function Page() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: 'Kitchen Cabinets',
    telephone: '+17472446687',
    email: 'ysaias101079@gmail.com',
    areaServed: ['Los Angeles', 'San Fernando Valley'],
    description: 'Professional cabinet installation covering expert assembly, precise installation, countertop work, and free on-site estimates.',
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <LandingPage />
    </>
  )
}
