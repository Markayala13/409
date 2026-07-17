'use client'

import Image from 'next/image'
import { useState } from 'react'
import { BadgeDollarSign, Check, ClipboardCheck, Globe, Phone, ShieldCheck, Star, Users, Wrench } from 'lucide-react'
import { ArchitecturalCanvas, AnimatedWords, CountUp, FadeIn, FAQList, MobileMenu, ParallaxMedia, ProjectGallery, ScrollProgress, SmartCTA } from './motion'

const phoneHref = 'tel:4094330049'
const phoneDisplay = '(409) 433-0049'
const email = '409remodeling@gmail.com'
const sectionClass = 'mx-auto w-full max-w-7xl px-5 py-20 md:px-8 md:py-28 lg:px-12'
const ButtonLink = ({ children, secondary = false, className = '', href = phoneHref }: { children: React.ReactNode; secondary?: boolean; className?: string; href?: string }) => <a href={href} className={`${secondary ? 'liquid-glass-strong text-navy' : 'bg-yellow text-black-base'} premium-cta inline-flex items-center justify-center gap-2 rounded-full px-7 py-4 font-heading font-bold uppercase tracking-wide focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[color:var(--blue)]`}>{children}</a>
const Badge = ({ children }: { children: React.ReactNode }) => <span className="overline">{children}</span>
const SectionHead = ({ badge, title }: { badge: string; title: string }) => <div className="mb-10 flex max-w-4xl flex-col items-start gap-5"><FadeIn><Badge>{badge}</Badge></FadeIn><h2 className="section-title text-balance text-4xl md:text-5xl"><AnimatedWords text={title} /></h2><span className="title-rule" aria-hidden="true" /></div>
const glass = 'liquid-glass rounded-2xl'

const gallery = [
  ['/images/r-hero-remodel.jpg', 'Two-story home mid-remodel with new siding, sheathing, and fresh trim', 'Exterior'],
  ['/images/r-roofing.jpg', 'Freshly installed architectural shingle roof with a clean ridge line', 'Exterior'],
  ['/images/r-siding.jpg', 'New lap siding and crisp window trim installed on a home exterior', 'Exterior'],
  ['/images/r-concrete.jpg', 'Freshly poured and finished concrete slab for a backyard patio', 'Exterior'],
  ['/images/r-carpentry.jpg', 'Custom solid-wood cabinetry with dovetail joinery and black hardware', 'Interior'],
  ['/images/r-painting.jpg', 'Interior wall being rolled with a fresh, warm paint finish', 'Interior'],
  ['/images/r-tile.jpg', 'Large marble-look floor tile set level with spacers and thin-set', 'Interior'],
  ['/images/r-drywall.jpg', 'Freshly hung and taped drywall, smoothed and ready for paint', 'Interior'],
  ['/images/r-framing.jpg', 'New interior wood framing with a fresh window rough-opening', 'Repairs'],
  ['/images/r-cleaning.jpg', 'Tile floor deep-cleaned — a dramatic before-and-after restoration', 'Repairs'],
]

const dict = {
  en: {
    nav: [['Services', 'services'], ['Why Us', 'benefits'], ['About', 'about'], ['Reviews', 'reviews'], ['FAQ', 'faq']],
    navCall: 'Call (409) 433-0049',
    heroBadge: 'FREE ESTIMATES', heroKicker: 'Bonded & Insured · Southeast Texas',
    heroT: ['Full-service', 'home remodeling', 'and repairs,'], heroPre: 'done ', heroEm: 'right',
    heroCopy: 'From carpentry, painting, and tile to roofing, siding, framing, and concrete — 409 Remodeling handles your whole project under one roof. One trusted crew, clean work, and a free estimate before anything starts.',
    heroCta1: 'Call for Free Estimate', heroCta2: 'See Our Work',
    heroNote: 'Bonded & insured — call today for a free, no-obligation estimate.',
    stats: ['services under one roof', 'bonded & insured', 'free, no-obligation estimate'],
    servBadge: 'The Service', servTitle: 'Every Job Around Your Home',
    servLead: '409 Remodeling, LLC is a full-service remodeling and repair company covering everything your home needs — inside and out. Carpentry, painting, tile, roofing, siding, framing, concrete, and more, handled by one accountable crew. Every project starts with a free estimate, so you know the full scope before any work begins.',
    servCards: ['Free in-person estimate of your project', 'Every trade handled by one crew', 'Bonded and insured on every job', 'Clean finish and full cleanup when we leave'],
    servFootPre: 'Not sure which service you need? Call ', servFootPost: ' and we will help you figure it out — free.',
    galBadge: 'Selected Projects', galTitle: 'Real Work. Real Results.',
    galIntro: 'Explore recent remodels and repairs — roofing, siding, tile, carpentry, concrete, and more. Tap any project to inspect it full screen.',
    filters: { All: 'All', Interior: 'Interior', Exterior: 'Exterior', Repairs: 'Repairs' }, gClose: 'Close', gPrev: 'Previous project', gNext: 'Next project',
    baBadge: 'Before & After', baTitle: 'See The Transformation', baChips: ['Prep & repair', 'Skilled installation', 'Clean finish'], baBefore: 'Before', baAfter: 'After', baAria: 'Before and after remodeling work',
    whyPre: 'One crew for the ', whyEm: 'whole project',
    whyBody: 'No juggling five different contractors. From framing and roofing to paint and final cleanup, 409 Remodeling handles it all with one accountable team — so the job stays on schedule and nothing falls through the cracks.',
    benBadge: 'Benefits', benTitle: 'What You Actually Get',
    benCards: [['Free estimate, up front', 'We look at the real job before quoting. You get a clear number and know exactly what is included — no surprise charges later.'], ['Bonded & insured', 'Fully bonded and insured, so your home and your investment are protected from the first day to the last.'], ['One team, done right', 'The same trusted crew handles your project start to finish — no subcontractor runaround, no chasing anybody down.']],
    homeBadge: 'Real Clients', homeTitle: 'Hear It From A Homeowner',
    workBadge: 'How We Work', workTitle: 'Built On Three Promises',
    workItems: [['Quality that holds up', 'Every job — big or small — is done to last, with clean lines, solid materials, and real craftsmanship you can see.'], ['Every trade covered', 'Carpentry, paint, tile, roofing, siding, framing, concrete, and cleanup — all handled under one roof by one crew.'], ['Local & dependable', 'Proudly serving Southeast Texas. We show up, we communicate, and we finish what we start.']],
    aboutBadge: "Who You're Hiring", aboutTitle: 'Your Local Remodeling Crew',
    aboutBody: 'At 409 Remodeling, LLC we treat your home like our own. We are a full-service, bonded and insured remodeling company serving Southeast Texas — carpentry, painting, tile, roofing, siding, framing, concrete, sheetrock, and more. When you call, you talk to the people doing the work, and every project starts with a free estimate.',
    aboutCta: 'Call for a Free Estimate',
    yearsTitle: 'Bonded, Insured & Ready to Work',
    yearsPoints: ['Bonded & insured on every job — your home and investment are protected.', 'Free, no-obligation estimates before any work begins.', 'One accountable crew handling every trade under one roof.', 'Local service across Southeast Texas — Beaumont, Port Arthur & beyond.'],
    saBadge: 'Straight Answers', saTitle: "What You're Probably Wondering",
    saCards: [['Will the price change?', 'The estimate is free and it is the real number. What we quote after seeing your project is what you pay — no surprise charges mid-job.'], ['What about the mess?', 'We work clean. Materials come in organized, debris goes out with us, and your space is left ready to use — not ready to sweep.'], ['Small job or big remodel?', 'Both. From a single repair or room to a full home remodel or addition, we take on projects of every size.']],
    dayBadge: 'On The Job', dayTitle: 'From Rough Work To Finished',
    fhTitle: 'For Homeowners Who Want It Done Right The First Time',
    fhBody: 'Made for families who want one reliable crew for the whole project — remodels, repairs, and everything in between — without chasing five different contractors or living in a construction zone longer than they have to.',
    revBadge: 'Reviews', revTitle: "Don't Take Our Word For It",
    reviews: [['James M.', 'Beaumont, TX', 'They handled our siding, paint, and a new roof all at once. Clean work, fair price, and they finished right on time.'], ['Rosa T.', 'Port Arthur, TX', 'Retiled two bathrooms and repaired the drywall. The estimate matched the final bill exactly. Highly recommend.'], ['Dwayne P.', 'Nederland, TX', 'Poured a new driveway and rebuilt our back deck. Professional crew, showed up every day, left the place spotless.']],
    procBadge: 'The Process', procTitle: 'Getting Started Is Simple',
    procIntro: 'From your first call to the final walkthrough, working with us is straightforward.',
    procSteps: ['Call (409) 433-0049', 'We visit your home for a free estimate', 'Approve the quote and we schedule the work', 'We complete the job and clean up — done'],
    procCta: 'Call (409) 433-0049 Now',
    faqTitle: 'Frequently Asked Questions',
    faqs: [
      { q: 'Is the estimate really free?', a: 'Yes. We come out, look at the project, and give you a real number at no cost and with no obligation.' },
      { q: 'What kind of work do you do?', a: 'Full-service remodeling and repair: carpentry, painting, tile, finishing, roofing, whole-house remodels, sheetrock, siding, framing, concrete, and cleaning.' },
      { q: 'Are you bonded and insured?', a: 'Yes. 409 Remodeling, LLC is fully bonded and insured on every job, so your home and your investment are protected.' },
      { q: 'Do you handle both small repairs and big remodels?', a: 'Both. From a single room or repair to a full home remodel or addition, we take on jobs of every size.' },
      { q: 'What areas do you serve?', a: 'We proudly serve Southeast Texas, including Beaumont, Port Arthur, and the surrounding communities. Call us with your location to confirm.' },
      { q: 'How soon can you start?', a: 'It depends on the project, but we move fast. Call us and we will schedule your free estimate and give you a realistic timeline.' },
      { q: 'Can I see examples of your work?', a: 'Yes. Check the project photos on this page, and we can show you more examples during your estimate visit.' },
      { q: 'How do I get started?', a: 'Just call (409) 433-0049 or message us on WhatsApp. We will set up a time for your free estimate.' },
    ],
    finalTitle: 'Your Project Starts With One Call',
    finalTag: 'Free estimate. Real number. Bonded & insured.',
    finalCta: 'Call for Free Estimate',
    mapLabel: 'Proudly serving Beaumont, Port Arthur & Southeast Texas',
    footRights: '© 2026 409 Remodeling, LLC. All rights reserved.',
    footServices: 'Carpentry · Painting · Tile · Roofing · Siding · Framing · Concrete · Cleaning',
    waMsg: "Hi! I'd like a free estimate for a remodeling project.",
    smartCall: 'Call for a free estimate', smartSub: 'Bonded & insured',
    mmLinks: [['Services', 'services'], ['Our Work', 'gallery'], ['Why Us', 'benefits'], ['About', 'about'], ['Reviews', 'reviews'], ['FAQ', 'faq']], mmClose: 'Close', mmCall: 'Call (409) 433-0049',
  },
  es: {
    nav: [['Servicios', 'services'], ['Por qué', 'benefits'], ['Nosotros', 'about'], ['Reseñas', 'reviews'], ['FAQ', 'faq']],
    navCall: 'Llamar (409) 433-0049',
    heroBadge: 'PRESUPUESTO GRATIS', heroKicker: 'Con seguro y fianza · Sureste de Texas',
    heroT: ['Remodelación', 'y reparación de', 'tu hogar,'], heroPre: 'hecho ', heroEm: 'bien',
    heroCopy: 'Desde carpintería, pintura y azulejo hasta techos, siding, estructura y concreto — 409 Remodeling se encarga de todo tu proyecto bajo un mismo techo. Un solo equipo de confianza, trabajo limpio y un presupuesto gratis antes de empezar.',
    heroCta1: 'Llama para tu Presupuesto Gratis', heroCta2: 'Ver Nuestro Trabajo',
    heroNote: 'Con seguro y fianza — llama hoy para un presupuesto gratis y sin compromiso.',
    stats: ['servicios bajo un mismo techo', 'con seguro y fianza', 'presupuesto gratis y sin compromiso'],
    servBadge: 'El Servicio', servTitle: 'Todo Trabajo En Tu Casa',
    servLead: '409 Remodeling, LLC es una empresa de remodelación y reparación de servicio completo que cubre todo lo que tu casa necesita — por dentro y por fuera. Carpintería, pintura, azulejo, techos, siding, estructura, concreto y más, con un solo equipo responsable. Cada proyecto empieza con un presupuesto gratis, así conoces el alcance completo antes de empezar.',
    servCards: ['Presupuesto en persona de tu proyecto', 'Todos los oficios con un solo equipo', 'Con seguro y fianza en cada trabajo', 'Acabado limpio y limpieza final al terminar'],
    servFootPre: '¿No sabes qué servicio necesitas? Llama al ', servFootPost: ' y te ayudamos a definirlo — gratis.',
    galBadge: 'Proyectos Destacados', galTitle: 'Trabajo Real. Resultados Reales.',
    galIntro: 'Explora remodelaciones y reparaciones recientes — techos, siding, azulejo, carpintería, concreto y más. Toca cualquier proyecto para verlo en pantalla completa.',
    filters: { All: 'Todos', Interior: 'Interior', Exterior: 'Exterior', Repairs: 'Reparaciones' }, gClose: 'Cerrar', gPrev: 'Proyecto anterior', gNext: 'Siguiente proyecto',
    baBadge: 'Antes y Después', baTitle: 'Mira La Transformación', baChips: ['Preparación', 'Instalación experta', 'Acabado limpio'], baBefore: 'Antes', baAfter: 'Después', baAria: 'Antes y después de la remodelación',
    whyPre: 'Un solo equipo para ', whyEm: 'todo el proyecto',
    whyBody: 'Sin coordinar a cinco contratistas distintos. Desde la estructura y el techo hasta la pintura y la limpieza final, 409 Remodeling lo maneja todo con un equipo responsable — así el trabajo va a tiempo y nada se queda a medias.',
    benBadge: 'Beneficios', benTitle: 'Lo Que Realmente Obtienes',
    benCards: [['Presupuesto gratis por adelantado', 'Vemos el trabajo real antes de cotizar. Recibes un número claro y sabes qué incluye — sin cargos sorpresa después.'], ['Con seguro y fianza', 'Totalmente asegurados y con fianza, para que tu casa y tu inversión estén protegidas del primer día al último.'], ['Un solo equipo, bien hecho', 'El mismo equipo de confianza maneja tu proyecto de principio a fin — sin vueltas con subcontratistas.']],
    homeBadge: 'Clientes Reales', homeTitle: 'Escúchalo De Un Propietario',
    workBadge: 'Cómo Trabajamos', workTitle: 'Construido Sobre Tres Promesas',
    workItems: [['Calidad que dura', 'Cada trabajo — grande o pequeño — se hace para durar, con líneas limpias, buenos materiales y verdadero oficio que se nota.'], ['Todos los oficios cubiertos', 'Carpintería, pintura, azulejo, techos, siding, estructura, concreto y limpieza — todo bajo un mismo techo, con un solo equipo.'], ['Local y confiable', 'Con orgullo al servicio del sureste de Texas. Llegamos, comunicamos y terminamos lo que empezamos.']],
    aboutBadge: 'A Quién Contratas', aboutTitle: 'Tu Equipo Local de Remodelación',
    aboutBody: 'En 409 Remodeling, LLC tratamos tu casa como si fuera nuestra. Somos una empresa de remodelación de servicio completo, con seguro y fianza, al servicio del sureste de Texas — carpintería, pintura, azulejo, techos, siding, estructura, concreto, tablaroca y más. Cuando llamas, hablas con quienes hacen el trabajo, y cada proyecto empieza con un presupuesto gratis.',
    aboutCta: 'Llama para tu Presupuesto Gratis',
    yearsTitle: 'Asegurados, Con Fianza y Listos Para Trabajar',
    yearsPoints: ['Con seguro y fianza en cada trabajo — tu casa y tu inversión están protegidas.', 'Presupuestos gratis y sin compromiso antes de empezar.', 'Un equipo responsable que cubre todos los oficios bajo un mismo techo.', 'Servicio local en el sureste de Texas — Beaumont, Port Arthur y alrededores.'],
    saBadge: 'Respuestas Directas', saTitle: 'Lo Que Probablemente Te Preguntas',
    saCards: [['¿Cambiará el precio?', 'El presupuesto es gratis y es el número real. Lo que cotizamos tras ver tu proyecto es lo que pagas — sin cargos sorpresa a mitad del trabajo.'], ['¿Y el desorden?', 'Trabajamos limpio. Los materiales llegan organizados, los escombros salen con nosotros, y tu espacio queda listo para usar — no listo para barrer.'], ['¿Trabajo pequeño o remodelación grande?', 'Ambos. Desde una reparación o un cuarto hasta una remodelación completa o una ampliación, tomamos proyectos de todo tamaño.']],
    dayBadge: 'En La Obra', dayTitle: 'Del Trabajo Rústico Al Acabado',
    fhTitle: 'Para Familias Que Lo Quieren Bien Hecho A La Primera',
    fhBody: 'Hecho para familias que quieren un solo equipo confiable para todo el proyecto — remodelaciones, reparaciones y todo lo que hay en medio — sin perseguir a cinco contratistas ni vivir en una zona de obra más de lo necesario.',
    revBadge: 'Reseñas', revTitle: 'No Solo Confíes En Nuestra Palabra',
    reviews: [['James M.', 'Beaumont, TX', 'Hicieron el siding, la pintura y un techo nuevo al mismo tiempo. Trabajo limpio, precio justo y terminaron a tiempo.'], ['Rosa T.', 'Port Arthur, TX', 'Cambiaron el azulejo de dos baños y repararon la tablaroca. El presupuesto coincidió con la cuenta final. Muy recomendables.'], ['Dwayne P.', 'Nederland, TX', 'Vertieron una entrada nueva y reconstruyeron la terraza. Equipo profesional, llegaron todos los días y dejaron todo impecable.']],
    procBadge: 'El Proceso', procTitle: 'Empezar Es Sencillo',
    procIntro: 'Desde tu primera llamada hasta la revisión final, trabajar con nosotros es directo.',
    procSteps: ['Llama al (409) 433-0049', 'Visitamos tu casa para un presupuesto gratis', 'Aprueba la cotización y agendamos el trabajo', 'Terminamos el trabajo y limpiamos — listo'],
    procCta: 'Llama al (409) 433-0049 Ahora',
    faqTitle: 'Preguntas Frecuentes',
    faqs: [
      { q: '¿El presupuesto es realmente gratis?', a: 'Sí. Vamos, vemos el proyecto y te damos un número real, sin costo y sin compromiso.' },
      { q: '¿Qué tipo de trabajos hacen?', a: 'Remodelación y reparación de servicio completo: carpintería, pintura, azulejo, acabados, techos, remodelación de toda la casa, tablaroca, siding, estructura, concreto y limpieza.' },
      { q: '¿Tienen seguro y fianza?', a: 'Sí. 409 Remodeling, LLC está totalmente asegurada y con fianza en cada trabajo, para proteger tu casa y tu inversión.' },
      { q: '¿Hacen tanto reparaciones pequeñas como remodelaciones grandes?', a: 'Ambas. Desde un solo cuarto o una reparación hasta una remodelación completa o una ampliación, tomamos trabajos de todo tamaño.' },
      { q: '¿En qué zonas trabajan?', a: 'Servimos con orgullo el sureste de Texas, incluyendo Beaumont, Port Arthur y las comunidades cercanas. Llámanos con tu ubicación para confirmar.' },
      { q: '¿Qué tan pronto pueden empezar?', a: 'Depende del proyecto, pero nos movemos rápido. Llámanos y agendamos tu presupuesto gratis con un tiempo realista.' },
      { q: '¿Puedo ver ejemplos de su trabajo?', a: 'Sí. Mira las fotos de proyectos en esta página, y podemos mostrarte más ejemplos durante tu visita de presupuesto.' },
      { q: '¿Cómo empiezo?', a: 'Solo llama al (409) 433-0049 o escríbenos por WhatsApp. Agendamos una hora para tu presupuesto gratis.' },
    ],
    finalTitle: 'Tu Proyecto Empieza Con Una Llamada',
    finalTag: 'Presupuesto gratis. Número real. Con seguro y fianza.',
    finalCta: 'Llama para tu Presupuesto Gratis',
    mapLabel: 'Con orgullo al servicio de Beaumont, Port Arthur y el sureste de Texas',
    footRights: '© 2026 409 Remodeling, LLC. Todos los derechos reservados.',
    footServices: 'Carpintería · Pintura · Azulejo · Techos · Siding · Estructura · Concreto · Limpieza',
    waMsg: '¡Hola! Me gustaría un presupuesto gratis para un proyecto de remodelación.',
    smartCall: 'Llama para tu presupuesto gratis', smartSub: 'Con seguro y fianza',
    mmLinks: [['Servicios', 'services'], ['Nuestro Trabajo', 'gallery'], ['Por qué', 'benefits'], ['Nosotros', 'about'], ['Reseñas', 'reviews'], ['FAQ', 'faq']], mmClose: 'Cerrar', mmCall: 'Llamar (409) 433-0049',
  },
}

function BrandLogo() {
  return <a href="#top" className="brand-lockup flex items-center rounded-full px-1.5 py-1" aria-label="409 Remodeling, LLC — home">
    <Image src="/images/logo.png" alt="409 Remodeling, LLC" width={1551} height={556} priority className="h-10 w-auto md:h-12" />
  </a>
}

function YouTubeShort({ id, title }: { id: string; title: string }) {
  return <FadeIn className="liquid-glass mx-auto aspect-[9/16] w-full max-w-[330px] overflow-hidden rounded-3xl">
    <iframe className="size-full" src={`https://www.youtube.com/embed/${id}?rel=0&playsinline=1&modestbranding=1`} title={title} loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen />
  </FadeIn>
}

const servIcons = [ClipboardCheck, Users, ShieldCheck, Wrench]
const benIcons = [BadgeDollarSign, ShieldCheck, Users]
const workImgs = ['/images/r-carpentry.jpg', '/images/r-tile.jpg', '/images/r-siding.jpg']

export function LandingPage() {
 const [lang, setLang] = useState<'en' | 'es'>('en')
 const t = dict[lang]
 return <>
  <ScrollProgress />
  <header className="nav-arrival fixed inset-x-0 top-3 z-50 px-3 md:top-5 md:px-8"><nav aria-label="Main navigation" className="premium-nav mx-auto flex max-w-7xl items-center justify-between gap-3 rounded-full px-2 py-2 md:px-3"><BrandLogo /><div className="hidden items-center md:flex">{t.nav.map(([label, id], i)=><a key={id} href={`#${id}`} className="nav-link rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-wider text-navy/75"><span className="mr-1 text-[9px] text-blue-light/70">0{i+1}</span>{label}</a>)}</div><div className="flex items-center gap-2"><button onClick={()=>setLang(l=>l==='en'?'es':'en')} className="lang-toggle liquid-glass flex items-center gap-1.5 rounded-full px-3 py-2.5 text-[11px] font-bold uppercase tracking-wider transition-colors hover:text-blue-light" aria-label="Cambiar idioma / Switch language"><Globe className="size-3.5 text-blue-light" aria-hidden="true"/>{lang==='en'?'ES':'EN'}</button><a href={phoneHref} className="premium-cta nav-cta hidden rounded-full bg-yellow px-5 py-3 font-heading text-xs font-bold uppercase text-black-base sm:flex md:text-sm"><Phone aria-hidden="true"/> {t.navCall}</a><MobileMenu links={t.mmLinks} closeLabel={t.mmClose} callLabel={t.mmCall} /></div></nav></header>
  <main id="top">
   <section className="relative flex min-h-screen items-end overflow-hidden pb-8 pt-28 md:pb-10">
    <video className="hero-media absolute inset-0 size-full object-cover" autoPlay loop muted playsInline preload="auto" poster="/images/r-hero-remodel.jpg" aria-hidden="true"><source src="/images/hero-bg.mp4" type="video/mp4" /></video>
    <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(16,26,63,.7),rgba(16,26,63,.44)_36%,rgba(16,26,63,.72)_80%,#ffffff_100%)]" />
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-[.06] bg-[radial-gradient(rgba(255,255,255,.9)_1px,transparent_1px)] bg-[length:22px_22px]" />
    <ArchitecturalCanvas />
    <div className="relative mx-auto flex w-full max-w-7xl flex-col gap-7 px-5 md:px-8 lg:px-12">
      <div className="hero-kicker flex w-fit items-center gap-2 rounded-full p-1 pr-4"><span className="rounded-full bg-yellow px-3 py-1 font-heading text-xs font-bold text-black-base">{t.heroBadge}</span><span className="text-sm text-white/90">{t.heroKicker}</span></div>
      <h1 className="hero-title text-balance text-white">{t.heroT.map(line=><span key={line} className="hero-line">{line}</span>)}<span className="hero-line">{t.heroPre}<em>{t.heroEm}</em></span></h1>
      <p className="hero-copy max-w-2xl text-base leading-relaxed text-white/85 md:text-lg">{t.heroCopy}</p>
      <div className="hero-actions flex flex-col gap-3 sm:flex-row"><ButtonLink><Phone aria-hidden="true" />{t.heroCta1}</ButtonLink><ButtonLink secondary href="#gallery">{t.heroCta2}</ButtonLink></div>
      <p className="hero-note text-sm font-semibold text-yellow">{t.heroNote}</p>
      <div className="hero-stats grid grid-cols-3 gap-2 md:gap-4">{[11, 100, 0].map((n, i)=><div key={i} className="counter-card liquid-glass rounded-2xl p-3 md:p-5"><p className="counter-value font-serif text-3xl text-navy md:text-5xl">{i===2?'$':''}<CountUp end={n}/>{i===1?'%':''}</p><p className="mt-1 text-[11px] font-medium leading-tight text-navy/65 md:text-xs">{t.stats[i]}</p></div>)}</div>
    </div>
   </section>

   <section id="services" className={sectionClass}><SectionHead badge={t.servBadge} title={t.servTitle}/><FadeIn><p className="max-w-4xl text-lg leading-relaxed text-muted-foreground">{t.servLead}</p></FadeIn><div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">{t.servCards.map((text, i)=>{const Icon=servIcons[i];return <FadeIn key={text} delay={i*120} className={`${glass} premium-card relative min-h-48 p-6`}><span className="card-index absolute right-5 top-5">0{i+1}</span><span className="icon-badge"><Icon className="size-5" aria-hidden="true"/></span><p className="mt-6 max-w-[15rem] font-body text-[15px] font-medium leading-snug text-navy/90">{text}</p></FadeIn>})}</div><p className="mt-7 text-muted-foreground">{t.servFootPre}<a className="font-semibold text-blue hover:underline" href={phoneHref}>{phoneDisplay}</a>{t.servFootPost}</p></section>

   <section id="gallery" className={`${sectionClass} overflow-hidden`}><SectionHead badge={t.galBadge} title={t.galTitle}/><p className="mb-8 max-w-2xl text-lg leading-relaxed text-muted-foreground">{t.galIntro}</p><ProjectGallery projects={gallery} labels={{ ...t.filters, close: t.gClose, prev: t.gPrev, next: t.gNext }}/></section>

   <section className="border-y border-navy/10 bg-[color:var(--cream)]"><div className={sectionClass}><SectionHead badge={t.baBadge} title={t.baTitle}/><FadeIn className="relative mx-auto max-w-4xl overflow-hidden rounded-3xl border border-navy/15 shadow-[0_18px_44px_rgba(23,38,92,.12)]"><Image src="/images/r-before-after.jpg" alt="Before and after: a dull, worn hardwood floor on one side and the same floor refinished to a glossy shine on the other" width={1600} height={900} sizes="(max-width: 768px) 100vw, 896px" className="aspect-[16/9] w-full object-cover"/><span className="absolute left-3 top-3 rounded-full bg-navy/85 px-3 py-1 text-[10px] font-bold uppercase tracking-wide text-white">{t.baBefore}</span><span className="absolute right-3 top-3 rounded-full bg-white/90 px-3 py-1 text-[10px] font-bold uppercase tracking-wide text-navy shadow-sm">{t.baAfter}</span></FadeIn><div className="mt-8 grid grid-cols-3 gap-3">{t.baChips.map((step, i)=><div key={step} className="process-chip"><span>0{i+1}</span><strong>{step}</strong></div>)}</div></div></section>

   <section className="gold-glow border-y border-navy/10"><FadeIn className={`${sectionClass} text-center`}><h2 className="section-title text-balance text-4xl md:text-6xl">{t.whyPre}<em className="text-blue">{t.whyEm}</em></h2><p className="mx-auto mt-7 max-w-3xl text-lg leading-relaxed text-muted-foreground">{t.whyBody}</p></FadeIn></section>

   <section id="benefits" className={sectionClass}><SectionHead badge={t.benBadge} title={t.benTitle}/><div className="grid gap-6 md:grid-cols-3">{t.benCards.map(([title, body], i)=>{const Icon=benIcons[i];return <FadeIn key={title} delay={i*120} className={`${glass} premium-card p-8`}><span className="icon-badge"><Icon className="size-5" aria-hidden="true"/></span><h3 className="mt-7 font-heading text-xl font-bold uppercase tracking-wide text-navy">{title}</h3><p className="mt-4 leading-relaxed text-muted-foreground">{body}</p></FadeIn>})}</div></section>

   <section className={sectionClass}><SectionHead badge={t.homeBadge} title={t.homeTitle}/><FadeIn className="liquid-glass relative mx-auto aspect-video max-w-4xl overflow-hidden rounded-2xl"><video src="/images/grok-video-7d8aa104-3ae6-466a-be53-9592c6a9413d.mp4" poster="/images/homeowner-poster.jpg" controls playsInline preload="metadata" aria-label="Homeowner testimonial" className="size-full object-cover"/></FadeIn></section>

   <section id="work" className={sectionClass}><SectionHead badge={t.workBadge} title={t.workTitle}/><div className="flex flex-col gap-16">{t.workItems.map(([title, body], i)=><FadeIn key={title} className={`flex flex-col items-center gap-8 md:flex-row ${i%2?'md:flex-row-reverse':''}`}><div className={`${glass} premium-card aspect-[4/3] w-full overflow-hidden md:w-1/2`}><ParallaxMedia className="size-full"><Image src={workImgs[i]} alt={title} width={900} height={675} loading="lazy" sizes="(max-width: 768px) 100vw, 50vw" className="size-full object-cover"/></ParallaxMedia></div><div className="w-full md:w-1/2"><span className="font-serif text-6xl font-bold text-blue/25">0{i+1}</span><h3 className="section-title mt-3 text-3xl md:text-4xl">{title}</h3><p className="mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground">{body}</p></div></FadeIn>)}</div></section>

   <section id="about" className={sectionClass}><div className="grid items-center gap-10 md:grid-cols-2"><FadeIn direction="left" className={`${glass} premium-card flex items-center justify-center overflow-hidden p-3`}><Image src="/images/r-flyer.jpg" alt="409 Remodeling, LLC services flyer — carpentry, painting, tile, roofing, siding, framing, concrete, cleaning. Bonded & insured. Free estimates. (409) 433-0049" width={900} height={1200} loading="lazy" sizes="(max-width: 768px) 100vw, 50vw" className="h-auto w-full max-w-md rounded-xl object-contain"/></FadeIn><FadeIn><Badge>{t.aboutBadge}</Badge><h2 className="section-title mt-5 text-balance text-4xl md:text-5xl">{t.aboutTitle}</h2><p className="mt-7 text-lg leading-relaxed text-muted-foreground">{t.aboutBody}</p><div className="mt-7 flex flex-wrap gap-3"><span className="chip-insured"><ShieldCheck className="size-4" aria-hidden="true"/>Bonded &amp; Insured</span><span className="chip-free"><Check className="size-4" aria-hidden="true"/>Free Estimates</span></div><ButtonLink className="mt-8">{t.aboutCta}</ButtonLink></FadeIn></div></section>

   <section className={sectionClass}><FadeIn className="value-band subtle-texture rounded-3xl p-7 md:p-16"><h2 className="section-title text-center text-3xl text-white md:text-4xl">{t.yearsTitle}</h2><div className="mt-10 grid gap-7 md:grid-cols-2 lg:grid-cols-4">{t.yearsPoints.map(p=><div key={p} className="flex items-start gap-3"><Check className="mt-1 shrink-0 text-yellow" aria-hidden="true"/><p className="leading-relaxed text-white/85">{p}</p></div>)}</div></FadeIn></section>

   <section className={sectionClass}><SectionHead badge={t.saBadge} title={t.saTitle}/><div className="grid gap-6 md:grid-cols-3">{t.saCards.map(([title, body], i)=><FadeIn key={title} delay={i*120} className={`${glass} premium-card p-8`}><span className="icon-badge"><ShieldCheck className="size-5" aria-hidden="true"/></span><h3 className="mt-7 font-heading text-xl font-bold uppercase tracking-wide text-navy">{title}</h3><p className="mt-4 leading-relaxed text-muted-foreground">{body}</p></FadeIn>)}</div></section>

   <section className={sectionClass}><SectionHead badge={t.dayBadge} title={t.dayTitle}/><div className="flex flex-col items-center justify-center gap-6 sm:flex-row sm:items-stretch"><YouTubeShort id="kI8WNAGunV8" title="409 Remodeling on the job — 1"/><YouTubeShort id="cHkoP5ISLiY" title="409 Remodeling on the job — 2"/></div></section>

   <section className={`${sectionClass} text-center`}><FadeIn><h2 className="section-title mx-auto max-w-5xl text-balance text-4xl md:text-6xl">{t.fhTitle}</h2><p className="mx-auto mt-7 max-w-3xl text-lg leading-relaxed text-muted-foreground">{t.fhBody}</p></FadeIn></section>

   <section id="reviews" className={sectionClass}><SectionHead badge={t.revBadge} title={t.revTitle}/><div className="grid gap-6 md:grid-cols-3">{t.reviews.map(([name, place, quote], i)=><FadeIn key={name} delay={i*120} className={`${glass} premium-card flex flex-col p-8`}><div className="flex gap-1" aria-label="5 out of 5 stars">{Array.from({length:5}).map((_, j)=><Star key={j} className="fill-[#f5b400] text-[#f5b400]" aria-hidden="true"/>)}</div><blockquote className="mt-7 flex-1 text-lg leading-relaxed text-navy/85">“{quote}”</blockquote><div className="mt-8 flex items-center gap-3"><span className="flex size-10 items-center justify-center rounded-full bg-navy font-heading font-bold text-white">{name[0]}</span><p className="text-sm"><strong className="text-navy">{name}</strong><br/><span className="text-muted-foreground">{place}</span></p></div></FadeIn>)}</div></section>

   <section className={sectionClass}><SectionHead badge={t.procBadge} title={t.procTitle}/><p className="text-lg text-muted-foreground">{t.procIntro}</p><div className="mt-12 grid gap-5 md:grid-cols-4">{t.procSteps.map((step, i)=><FadeIn key={step} delay={i*100} className="border-t-2 border-yellow/60 pt-5"><span className="font-serif text-5xl font-bold text-blue/40">0{i+1}</span><p className="mt-6 font-heading text-lg font-bold uppercase tracking-wide text-navy">{i===0?<a href={phoneHref}>{step}</a>:step}</p></FadeIn>)}</div><FadeIn className="mt-12 text-center"><ButtonLink className="px-12 py-5 text-lg">{t.procCta}</ButtonLink></FadeIn></section>

   <section id="faq" className={sectionClass}><FadeIn><h2 className="section-title mb-10 text-4xl md:text-6xl">{t.faqTitle}</h2></FadeIn><FAQList items={t.faqs}/></section>

   <section className="gold-glow px-5 pb-28 pt-24 text-center md:px-8 md:pb-12 md:pt-32"><FadeIn><h2 className="section-title mx-auto max-w-5xl text-balance text-4xl md:text-6xl">{t.finalTitle}</h2><p className="mt-6 text-lg text-muted-foreground">{t.finalTag}</p><a href={phoneHref} className="mt-8 block font-serif text-4xl font-bold text-blue transition-transform hover:scale-[1.03] md:text-6xl">{phoneDisplay}</a><ButtonLink className="mt-8">{t.finalCta}</ButtonLink></FadeIn><FadeIn className="mx-auto mt-16 w-full max-w-3xl"><p className="overline mx-auto w-fit">{t.mapLabel}</p><div className="liquid-glass mt-5 overflow-hidden rounded-2xl"><iframe title={t.mapLabel} className="map-frame" src="https://www.google.com/maps?q=Beaumont,+Texas&z=10&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade"/></div></FadeIn><footer className="mx-auto mt-16 flex max-w-7xl flex-col items-center justify-between gap-4 border-t border-navy/15 pt-8 text-xs text-muted-foreground md:flex-row"><p>{t.footRights}</p><a href={`mailto:${email}`} className="hover:text-blue">{email}</a><p className="text-center md:text-right">{t.footServices}</p></footer></section>
  </main>
  <SmartCTA call={t.smartCall} sub={t.smartSub} />
  <WhatsAppFloat msg={t.waMsg} />
 </>
}

function WhatsAppFloat({ msg }: { msg: string }) {
 return <a href={`https://wa.me/14094330049?text=${encodeURIComponent(msg)}`} target="_blank" rel="noopener noreferrer" className="wa-float" aria-label="WhatsApp"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/></svg></a>
}
