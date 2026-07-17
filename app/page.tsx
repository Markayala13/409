import { LandingPage } from '@/components/landing-page'

export default function Page() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'GeneralContractor',
    name: '409 Remodeling, LLC',
    telephone: '+14094330049',
    email: '409remodeling@gmail.com',
    areaServed: ['Beaumont', 'Port Arthur', 'Nederland', 'Southeast Texas'],
    description: 'Full-service home remodeling and repairs: carpentry, painting, tile, finishing, roofing, whole-house remodels, sheetrock, siding, framing, concrete, and cleaning. Bonded & insured. Free estimates.',
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <LandingPage />
    </>
  )
}
