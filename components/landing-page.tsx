'use client'

import Image from 'next/image'
import { useState } from 'react'
import { BadgeDollarSign, CalendarCheck, Check, ClipboardCheck, Globe, Hammer, Layers, Phone, Play, ShieldCheck, Star, Users, Wrench } from 'lucide-react'
import { ArchitecturalCanvas, AnimatedWords, BeforeAfter, CountUp, FadeIn, FAQList, MobileMenu, ParallaxMedia, ProjectGallery, ScrollProgress, SmartCTA } from './motion'

const phoneHref = 'tel:7472446687'
const sectionClass = 'mx-auto w-full max-w-7xl px-5 py-20 md:px-8 md:py-28 lg:px-12'
const ButtonLink = ({ children, secondary = false, className = '', href = phoneHref }: { children: React.ReactNode; secondary?: boolean; className?: string; href?: string }) => <a href={href} className={`${secondary ? 'liquid-glass-strong text-foreground' : 'bg-yellow text-black-base'} premium-cta inline-flex items-center justify-center gap-2 rounded-full px-7 py-4 font-heading font-bold uppercase tracking-wide focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold ${className}`}>{children}</a>
const Badge = ({ children }: { children: React.ReactNode }) => <span className="overline">{children}</span>
const SectionHead = ({ badge, title }: { badge: string; title: string }) => <div className="mb-10 flex max-w-4xl flex-col items-start gap-5"><FadeIn><Badge>{badge}</Badge></FadeIn><h2 className="section-title text-balance text-4xl md:text-5xl"><AnimatedWords text={title} /></h2><span className="title-rule" aria-hidden="true" /></div>
const glass = 'liquid-glass rounded-2xl'

const gallery = [
  ['/images/project-01.jpg', 'Completed white and navy kitchen with island and hardwood floors', 'Completed'],
  ['/images/project-03.jpg', 'Completed light wood and white kitchen with illuminated island', 'Completed'],
  ['/images/project-07.jpg', 'Completed white kitchen with marble backsplash and island seating', 'Completed'],
  ['/images/project-08.jpg', 'Completed white kitchen with marble waterfall island', 'Completed'],
  ['/images/project-09.jpg', 'Completed white kitchen with marble backsplash', 'Completed'],
  ['/images/project-14.jpg', 'Completed white kitchen with marble countertops', 'Completed'],
  ['/images/project-15.jpg', 'Completed open-concept white kitchen', 'Completed'],
  ['/images/project-17.jpg', 'Completed white kitchen with marble floors', 'Completed'],
  ['/images/project-18.jpg', 'Completed large white kitchen with marble island', 'Completed'],
  ['/images/project-23.jpg', 'Completed gray kitchen with white waterfall peninsula', 'Completed'],
  ['/images/project-28.jpg', 'Completed gray U-shaped kitchen with hardwood floors', 'Completed'],
  ['/images/project-02.jpg', 'White shaker cabinets with butcher-block countertops being installed', 'In Progress'],
  ['/images/project-04.jpg', 'Navy island cabinet installation in progress', 'In Progress'],
  ['/images/project-05.jpg', 'Sage green kitchen with new appliances during installation', 'In Progress'],
  ['/images/project-06.jpg', 'Green cabinets with wood island mid-installation', 'In Progress'],
  ['/images/project-10.jpg', 'Light wood kitchen with navy island installation', 'In Progress'],
  ['/images/project-11.jpg', 'Gray cabinets with temporary butcher-block counters', 'In Progress'],
  ['/images/project-12.jpg', 'Tall white pantry cabinet installation', 'In Progress'],
  ['/images/project-13.jpg', 'Walnut cabinets with butcher-block countertops', 'In Progress'],
  ['/images/project-19.jpg', 'Wood slat island installation in progress', 'In Progress'],
  ['/images/project-20.jpg', 'Gray cabinets during countertop installation', 'In Progress'],
  ['/images/project-21.jpg', 'White cabinets with wood counters mid-install', 'In Progress'],
  ['/images/project-22.jpg', 'White kitchen cabinet installation in progress', 'In Progress'],
  ['/images/project-24.jpg', 'White and wood island installation', 'In Progress'],
  ['/images/project-25.jpg', 'Light wood kitchen cabinet installation', 'In Progress'],
  ['/images/project-26.jpg', 'Navy island with marble countertops mid-install', 'In Progress'],
  ['/images/project-27.jpg', 'Large gray kitchen nearing completion', 'In Progress'],
  ['/images/project-16.jpg', 'Custom white marble bathroom vanity', 'Vanity'],
]

const dict = {
  en: {
    nav: [['Services', 'services'], ['Why Us', 'benefits'], ['About', 'about'], ['Reviews', 'reviews'], ['FAQ', 'faq']],
    navCall: 'Call 747.244.6687',
    heroBadge: '3 DAYS', heroKicker: 'Complete kitchen installation',
    heroT: ['Your new', 'kitchen cabinets,', 'installed in'], heroPre: 'just ', heroEm: '3 days',
    heroCopy: 'Professional cabinet installation, assembly, and countertops — done right by a team with 20 years of experience. No guesswork, no surprises: get your free estimate today and know exactly what your project needs.',
    heroCta1: 'Call for Free Estimate', heroCta2: 'See Our Work',
    heroNote: 'Call today — your new kitchen could be ready by next week.',
    stats: ['days to a finished kitchen', 'years of experience', 'free on-site estimate'], sDays: ' DAYS', sYrs: ' YRS',
    servBadge: 'The Service', servTitle: 'Everything Your Kitchen Needs',
    servLead: 'Kitchen Cabinets is a professional cabinet installation service covering everything your kitchen needs: expert assembly, precise installation, and countertop work. Every project starts with a free on-site estimate, so you know the full scope before any work begins. Most kitchens are completed in just 3 days.',
    servCards: ['Free in-person estimate of your kitchen project', 'Professional assembly of your cabinets', 'Complete cabinet installation', 'Countertop installation'],
    servFootPre: 'Most projects completed in 3 days. Call ', servFootPost: ' to schedule your free estimate.',
    galBadge: 'Selected Projects', galTitle: 'Real Work. Real Transformation.',
    galIntro: 'Explore completed kitchens, active installations, and custom cabinet work. Tap any project to inspect it full screen.',
    filters: { All: 'All', Completed: 'Completed', 'In Progress': 'In Progress', Vanity: 'Vanity' }, gClose: 'Close', gPrev: 'Previous project', gNext: 'Next project',
    baBadge: 'Installation to Finish', baTitle: 'Drag To See The Difference', baChips: ['Assembly', 'Precision leveling', 'Final installation'], baBefore: 'Installation', baAfter: 'Finished', baAria: 'Compare installation and finished kitchen',
    whyPre: 'Why wait weeks? We do it in ', whyEm: '3 days',
    whyBody: 'While other installers stretch projects across multiple weeks, we complete your entire kitchen cabinet installation in 3 days. One focused team, one clear timeline, and a kitchen you can actually use by the end of the week.',
    benBadge: 'Benefits', benTitle: 'What You Actually Get',
    benCards: [['Your kitchen back in 3 days', "No weeks of dust, noise, and eating takeout. We're in, we install, we're out. By day 3 you're cooking in your new kitchen."], ['No surprises on price', "Free estimate before anything starts. You know exactly what the job costs and what's included — no add-ons showing up later."], ['One team handles everything', "Assembly, installation, and countertop — done by the same hands with 20 years of experience. You don't coordinate anyone or chase anybody."]],
    homeBadge: 'Real Clients', homeTitle: 'Hear It From A Homeowner',
    workBadge: 'How We Work', workTitle: 'Built On Three Promises',
    workItems: [['Complete installation in 3 days', 'Cabinet assembly, wall installation, leveling, and countertop — the full project completed in 3 working days.'], ['20 years of hands-on experience', "Two decades installing kitchen cabinets. Every measurement, cut, and adjustment done by someone who's seen every type of kitchen."], ['Free on-site estimate', 'We look at your actual kitchen before quoting. The estimate is free, with no commitment.']],
    aboutBadge: "Who You're Hiring", aboutTitle: 'The Guy Behind Your Kitchen',
    aboutBody: "I'm Ysaias. I spent years installing kitchens for a company before going out on my own — 20 years total doing this work. Now every project is mine from start to finish: I measure it, I assemble it, I install it. When you call, you talk to the person who's actually doing the job.",
    aboutCta: 'Call Ysaias Directly',
    yearsTitle: '20 Years of Kitchens Behind This Work',
    yearsPoints: ['20 years installing kitchen cabinets, countertops included.', 'Started in the trade working for an established installation company before going independent.', 'Every project done personally — no rotating crews, no subcontractors.', 'Free on-site estimates on every job, no exceptions.'],
    saBadge: 'Straight Answers', saTitle: "What You're Probably Wondering",
    saCards: [['Will it really take 3 days?', 'Three days means three days. The timeline is set at the estimate, and it’s the same person doing the whole job — no waiting on other crews.'], ['What about the mess?', 'We work clean. Materials come in organized, debris goes out with us, and your kitchen is left ready to use — not ready to sweep.'], ['Will the price change?', 'The estimate is free and it’s the real number. What we quote after seeing your kitchen is what you pay. No surprise charges mid-project.']],
    dayBadge: 'Day 1 vs Day 3', dayTitle: 'Watch A Kitchen Come Together',
    fhTitle: "For Homeowners Who Can't Live Without a Kitchen for Weeks",
    fhBody: 'Made for families remodeling their kitchen who already have their cabinets picked out — or ready to — and want them assembled and installed fast, without a construction zone taking over the house.',
    revBadge: 'Reviews', revTitle: "Don't Take Our Word For It",
    reviews: [['Maria G.', 'Van Nuys', 'Our cabinets were installed in exactly three days. The work was clean, precise, and our kitchen looks incredible.'], ['David R.', 'Burbank', 'The estimate matched the final price. Ysaias was organized, straightforward, and left the room spotless.'], ['Sandra L.', 'North Hollywood', 'After weeks of worrying about the remodel, the actual installation was the easiest part. Fast and beautifully done.']],
    procBadge: 'The Process', procTitle: 'Getting Started Is Simple',
    procIntro: 'From your first call to your finished kitchen, the process is straightforward.',
    procSteps: ['Call 747.244.6687', 'We visit your home for a free estimate', 'Approve the quote and we schedule your installation', 'We install your kitchen — done'],
    procCta: 'Call 747.244.6687 Now',
    faqTitle: 'Frequently Asked Questions',
    faqs: [
      { q: 'Is the estimate really free?', a: 'Yes. We visit your home, look at the space and your cabinets, and give you a real number. No cost, no commitment.' },
      { q: 'Do you sell the cabinets or just install them?', a: 'We handle assembly and installation. You purchase your cabinets, and we take care of everything from there — including the countertop.' },
      { q: 'How long does the installation take?', a: "Most kitchens are completed in 3 days. You'll get your exact timeline at the estimate, based on your kitchen's size." },
      { q: 'Do you also install countertops?', a: "Yes. Countertop installation is part of the service, so you don't need to hire a second contractor." },
      { q: 'What areas do you serve?', a: "Call us with your location and we'll confirm availability." },
      { q: 'What if my kitchen has an unusual layout?', a: "With 20 years of experience, there's very little we haven't seen. Corner cabinets, islands, tight spaces — we've installed them all." },
      { q: 'Can I see examples of your work?', a: 'Yes. Check the photos on this page, and we can show you more examples during your estimate visit.' },
      { q: 'How do I schedule my estimate?', a: "Just call 747.244.6687. We'll set a date and time that works for you." },
    ],
    finalTitle: 'Your New Kitchen Starts With One Call',
    finalTag: 'Free estimate. Real number. Kitchen done in 3 days.',
    finalCta: 'Call for Free Estimate',
    mapLabel: 'Proudly serving the San Fernando Valley, CA',
    footRights: '© 2026 Kitchen Cabinets. All rights reserved.',
    footServices: 'Installation · Professional Assembly · Countertop · 20 Years of Experience',
    waMsg: "Hi! I'd like a free estimate for my kitchen cabinets.",
    smartCall: 'Call for a free estimate', smartSub: '3-day installation',
    mmLinks: [['Services', 'services'], ['Our Work', 'gallery'], ['Benefits', 'benefits'], ['About', 'about'], ['Reviews', 'reviews'], ['FAQ', 'faq']], mmClose: 'Close', mmCall: 'Call 747.244.6687',
  },
  es: {
    nav: [['Servicios', 'services'], ['Por qué', 'benefits'], ['Nosotros', 'about'], ['Reseñas', 'reviews'], ['FAQ', 'faq']],
    navCall: 'Llamar 747.244.6687',
    heroBadge: '3 DÍAS', heroKicker: 'Instalación completa de cocina',
    heroT: ['Tus nuevos', 'gabinetes de cocina,', 'instalados en'], heroPre: 'en solo ', heroEm: '3 días',
    heroCopy: 'Instalación, ensamblaje y encimeras de gabinetes hechos con precisión por un equipo con 20 años de experiencia. Sin adivinanzas ni sorpresas: pide tu presupuesto gratis hoy y sabe exactamente qué necesita tu proyecto.',
    heroCta1: 'Llama para tu Presupuesto Gratis', heroCta2: 'Ver Nuestro Trabajo',
    heroNote: 'Llama hoy — tu nueva cocina podría estar lista la próxima semana.',
    stats: ['días para una cocina terminada', 'años de experiencia', 'presupuesto gratis a domicilio'], sDays: ' DÍAS', sYrs: ' AÑOS',
    servBadge: 'El Servicio', servTitle: 'Todo Lo Que Tu Cocina Necesita',
    servLead: 'Kitchen Cabinets es un servicio profesional de instalación de gabinetes que cubre todo lo que tu cocina necesita: ensamblaje experto, instalación precisa y trabajo de encimeras. Cada proyecto comienza con un presupuesto gratis a domicilio, así conoces el alcance completo antes de empezar. La mayoría de las cocinas se terminan en solo 3 días.',
    servCards: ['Presupuesto en persona de tu proyecto de cocina', 'Ensamblaje profesional de tus gabinetes', 'Instalación completa de gabinetes', 'Instalación de encimeras'],
    servFootPre: 'La mayoría de los proyectos se terminan en 3 días. Llama al ', servFootPost: ' para agendar tu presupuesto gratis.',
    galBadge: 'Proyectos Destacados', galTitle: 'Trabajo Real. Transformación Real.',
    galIntro: 'Explora cocinas terminadas, instalaciones en proceso y trabajo de gabinetes a medida. Toca cualquier proyecto para verlo en pantalla completa.',
    filters: { All: 'Todos', Completed: 'Terminadas', 'In Progress': 'En Proceso', Vanity: 'Tocador' }, gClose: 'Cerrar', gPrev: 'Proyecto anterior', gNext: 'Siguiente proyecto',
    baBadge: 'De la Instalación al Final', baTitle: 'Arrastra Para Ver La Diferencia', baChips: ['Ensamblaje', 'Nivelación precisa', 'Instalación final'], baBefore: 'Instalación', baAfter: 'Terminado', baAria: 'Comparar instalación y cocina terminada',
    whyPre: '¿Por qué esperar semanas? Lo hacemos en ', whyEm: '3 días',
    whyBody: 'Mientras otros instaladores estiran los proyectos durante varias semanas, nosotros completamos toda la instalación de tus gabinetes de cocina en 3 días. Un equipo enfocado, un cronograma claro y una cocina que puedes usar al final de la semana.',
    benBadge: 'Beneficios', benTitle: 'Lo Que Realmente Obtienes',
    benCards: [['Tu cocina de vuelta en 3 días', 'Sin semanas de polvo, ruido y comida para llevar. Entramos, instalamos y salimos. Para el día 3 ya estás cocinando en tu nueva cocina.'], ['Sin sorpresas en el precio', 'Presupuesto gratis antes de empezar. Sabes exactamente cuánto cuesta el trabajo y qué incluye — sin cargos extra apareciendo después.'], ['Un solo equipo hace todo', 'Ensamblaje, instalación y encimera — hechos por las mismas manos con 20 años de experiencia. No coordinas a nadie ni persigues a nadie.']],
    homeBadge: 'Clientes Reales', homeTitle: 'Escúchalo De Un Propietario',
    workBadge: 'Cómo Trabajamos', workTitle: 'Construido Sobre Tres Promesas',
    workItems: [['Instalación completa en 3 días', 'Ensamblaje de gabinetes, instalación en pared, nivelación y encimera — el proyecto completo terminado en 3 días de trabajo.'], ['20 años de experiencia práctica', 'Dos décadas instalando gabinetes de cocina. Cada medida, corte y ajuste hecho por alguien que ha visto todo tipo de cocina.'], ['Presupuesto gratis a domicilio', 'Vemos tu cocina real antes de cotizar. El presupuesto es gratis, sin compromiso.']],
    aboutBadge: 'A Quién Contratas', aboutTitle: 'El Hombre Detrás De Tu Cocina',
    aboutBody: 'Soy Ysaias. Pasé años instalando cocinas para una empresa antes de independizarme — 20 años en total haciendo este trabajo. Ahora cada proyecto es mío de principio a fin: yo lo mido, lo ensamblo y lo instalo. Cuando llamas, hablas con la persona que realmente hace el trabajo.',
    aboutCta: 'Llama a Ysaias Directamente',
    yearsTitle: '20 Años de Cocinas Detrás de Este Trabajo',
    yearsPoints: ['20 años instalando gabinetes de cocina, encimeras incluidas.', 'Empezó en el oficio trabajando para una empresa de instalación establecida antes de independizarse.', 'Cada proyecto hecho personalmente — sin cuadrillas rotativas, sin subcontratistas.', 'Presupuestos gratis a domicilio en cada trabajo, sin excepciones.'],
    saBadge: 'Respuestas Directas', saTitle: 'Lo Que Probablemente Te Preguntas',
    saCards: [['¿De verdad tomará 3 días?', 'Tres días significa tres días. El cronograma se fija en el presupuesto, y es la misma persona haciendo todo el trabajo — sin esperar a otras cuadrillas.'], ['¿Y el desorden?', 'Trabajamos limpio. Los materiales llegan organizados, los escombros salen con nosotros, y tu cocina queda lista para usar — no lista para barrer.'], ['¿Cambiará el precio?', 'El presupuesto es gratis y es el número real. Lo que cotizamos tras ver tu cocina es lo que pagas. Sin cargos sorpresa a mitad del proyecto.']],
    dayBadge: 'Día 1 vs Día 3', dayTitle: 'Mira Una Cocina Tomar Forma',
    fhTitle: 'Para Familias Que No Pueden Vivir Sin Cocina Durante Semanas',
    fhBody: 'Hecho para familias que remodelan su cocina y ya tienen sus gabinetes elegidos — o están por hacerlo — y quieren que se los ensamblen e instalen rápido, sin una zona de construcción apoderándose de la casa.',
    revBadge: 'Reseñas', revTitle: 'No Solo Confíes En Nuestra Palabra',
    reviews: [['Maria G.', 'Van Nuys', 'Nuestros gabinetes se instalaron en exactamente tres días. El trabajo fue limpio, preciso, y nuestra cocina se ve increíble.'], ['David R.', 'Burbank', 'El presupuesto coincidió con el precio final. Ysaias fue organizado, directo, y dejó el cuarto impecable.'], ['Sandra L.', 'North Hollywood', 'Tras semanas de preocupación por la remodelación, la instalación fue la parte más fácil. Rápida y hermosamente hecha.']],
    procBadge: 'El Proceso', procTitle: 'Empezar Es Sencillo',
    procIntro: 'Desde tu primera llamada hasta tu cocina terminada, el proceso es directo.',
    procSteps: ['Llama al 747.244.6687', 'Visitamos tu casa para un presupuesto gratis', 'Aprueba la cotización y agendamos tu instalación', 'Instalamos tu cocina — listo'],
    procCta: 'Llama al 747.244.6687 Ahora',
    faqTitle: 'Preguntas Frecuentes',
    faqs: [
      { q: '¿El presupuesto es realmente gratis?', a: 'Sí. Visitamos tu casa, vemos el espacio y tus gabinetes, y te damos un número real. Sin costo, sin compromiso.' },
      { q: '¿Venden los gabinetes o solo los instalan?', a: 'Nos encargamos del ensamblaje y la instalación. Tú compras tus gabinetes y nosotros nos ocupamos de todo lo demás — incluyendo la encimera.' },
      { q: '¿Cuánto tarda la instalación?', a: 'La mayoría de las cocinas se terminan en 3 días. Recibirás tu cronograma exacto en el presupuesto, según el tamaño de tu cocina.' },
      { q: '¿También instalan encimeras?', a: 'Sí. La instalación de encimeras es parte del servicio, así que no necesitas contratar a un segundo contratista.' },
      { q: '¿En qué zonas trabajan?', a: 'Llámanos con tu ubicación y confirmamos disponibilidad.' },
      { q: '¿Y si mi cocina tiene un diseño poco común?', a: 'Con 20 años de experiencia, hay muy poco que no hayamos visto. Gabinetes de esquina, islas, espacios reducidos — los hemos instalado todos.' },
      { q: '¿Puedo ver ejemplos de su trabajo?', a: 'Sí. Mira las fotos en esta página, y podemos mostrarte más ejemplos durante tu visita de presupuesto.' },
      { q: '¿Cómo agendo mi presupuesto?', a: 'Solo llama al 747.244.6687. Fijamos una fecha y hora que te funcione.' },
    ],
    finalTitle: 'Tu Nueva Cocina Empieza Con Una Llamada',
    finalTag: 'Presupuesto gratis. Número real. Cocina lista en 3 días.',
    finalCta: 'Llama para tu Presupuesto Gratis',
    mapLabel: 'Con orgullo al servicio del San Fernando Valley, CA',
    footRights: '© 2026 Kitchen Cabinets. Todos los derechos reservados.',
    footServices: 'Instalación · Ensamblaje Profesional · Encimeras · 20 Años de Experiencia',
    waMsg: '¡Hola! Me gustaría un presupuesto gratis para los gabinetes de mi cocina.',
    smartCall: 'Llama para tu presupuesto gratis', smartSub: 'Instalación en 3 días',
    mmLinks: [['Servicios', 'services'], ['Nuestro Trabajo', 'gallery'], ['Beneficios', 'benefits'], ['Nosotros', 'about'], ['Reseñas', 'reviews'], ['FAQ', 'faq']], mmClose: 'Cerrar', mmCall: 'Llamar 747.244.6687',
  },
}

const servIcons = [ClipboardCheck, Wrench, Hammer, Layers]
const benIcons = [CalendarCheck, BadgeDollarSign, Users]
const workImgs = ['/images/installer-work.png', '/images/cabinet-detail.png', '/images/kitchen-light.png']

export function LandingPage() {
 const [lang, setLang] = useState<'en' | 'es'>('en')
 const t = dict[lang]
 return <>
  <ScrollProgress />
  <header className="nav-arrival fixed inset-x-0 top-3 z-50 px-3 md:top-5 md:px-8"><nav aria-label="Main navigation" className="premium-nav mx-auto flex max-w-7xl items-center justify-between gap-3 rounded-full px-2 py-2 md:px-3"><a href="#top" className="brand-lockup flex items-center gap-3 rounded-full px-2 py-1"><span className="brand-mark flex size-9 items-center justify-center rounded-full font-display text-xs text-black-base">KC</span><span className="font-display text-xs uppercase leading-none tracking-tight text-foreground sm:text-sm">Kitchen<br/><span className="text-gold">Cabinets</span></span></a><div className="hidden items-center md:flex">{t.nav.map(([label, id], i)=><a key={id} href={`#${id}`} className="nav-link rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-wider text-foreground/75"><span className="mr-1 text-[9px] text-gold/60">0{i+1}</span>{label}</a>)}</div><div className="flex items-center gap-2"><button onClick={()=>setLang(l=>l==='en'?'es':'en')} className="lang-toggle liquid-glass flex items-center gap-1.5 rounded-full px-3 py-2.5 text-[11px] font-bold uppercase tracking-wider text-foreground/85 transition-colors hover:text-gold" aria-label="Cambiar idioma / Switch language"><Globe className="size-3.5 text-gold" aria-hidden="true"/>{lang==='en'?'ES':'EN'}</button><a href={phoneHref} className="premium-cta nav-cta hidden rounded-full bg-yellow px-5 py-3 font-heading text-xs font-bold uppercase text-black-base sm:flex md:text-sm"><Phone aria-hidden="true"/> {t.navCall}</a><MobileMenu links={t.mmLinks} closeLabel={t.mmClose} callLabel={t.mmCall} /></div></nav></header>
  <main id="top">
   <section className="relative flex min-h-screen items-end overflow-hidden pb-8 pt-28 md:pb-10">
    <Image src="/images/client-kitchen-08.png" alt="Completed premium dark wood kitchen with marble island" fill priority sizes="100vw" className="hero-media object-cover" />
    <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(11,11,11,.52),rgba(11,11,11,.24)_36%,rgba(11,11,11,.82)_78%,#0B0B0B_96%)]" />
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-[.05] bg-[radial-gradient(rgba(0,0,0,.9)_1px,transparent_1px)] bg-[length:22px_22px]" />
    <ArchitecturalCanvas />
    <div className="relative mx-auto flex w-full max-w-7xl flex-col gap-7 px-5 md:px-8 lg:px-12">
      <div className="hero-kicker liquid-glass flex w-fit items-center gap-2 rounded-full p-1 pr-4"><span className="rounded-full bg-gold-light px-3 py-1 font-heading text-xs font-bold text-black-base">{t.heroBadge}</span><span className="text-sm text-foreground/90">{t.heroKicker}</span></div>
      <h1 className="hero-title text-balance text-foreground">{t.heroT.map(line=><span key={line} className="hero-line">{line}</span>)}<span className="hero-line">{t.heroPre}<em className="text-gold-light">{t.heroEm}</em></span></h1>
      <p className="hero-copy max-w-2xl text-base font-light leading-relaxed text-foreground/80 md:text-lg">{t.heroCopy}</p>
      <div className="hero-actions flex flex-col gap-3 sm:flex-row"><ButtonLink><Phone aria-hidden="true" />{t.heroCta1}</ButtonLink><ButtonLink secondary href="#gallery">{t.heroCta2}</ButtonLink></div>
      <p className="hero-note text-sm italic text-gold">{t.heroNote}</p>
      <div className="hero-stats grid grid-cols-3 gap-2 md:gap-4">{[[3, t.stats[0], 'yellow'], [20, t.stats[1], 'gold'], [0, t.stats[2], 'gold']].map(([n, label, c], i)=><div key={i} className="counter-card liquid-glass rounded-2xl p-3 md:p-5"><p className={`counter-value font-serif text-3xl md:text-5xl ${c==='yellow'?'text-gold-light':'text-gold'}`}>{i===2?'$':''}<CountUp end={n as number}/>{i===0&&<span className="text-base md:text-xl">{t.sDays}</span>}{i===1&&<span className="text-base md:text-xl">{t.sYrs}</span>}</p><p className="mt-1 text-[11px] leading-tight text-foreground/70 md:text-xs">{label as string}</p></div>)}</div>
    </div>
   </section>

   <section id="services" className={sectionClass}><SectionHead badge={t.servBadge} title={t.servTitle}/><FadeIn><p className="max-w-4xl text-lg font-light leading-relaxed text-foreground/75">{t.servLead}</p></FadeIn><div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">{t.servCards.map((text, i)=>{const Icon=servIcons[i];return <FadeIn key={text} delay={i*120} className={`${glass} premium-card relative min-h-48 p-6`}><span className="card-index absolute right-5 top-5">0{i+1}</span><span className="icon-badge"><Icon className="size-5" aria-hidden="true"/></span><p className="mt-6 max-w-[15rem] font-body text-[15px] font-medium leading-snug text-foreground/90">{text}</p></FadeIn>})}</div><p className="mt-7 text-muted-foreground">{t.servFootPre}<a className="text-gold hover:underline" href={phoneHref}>747.244.6687</a>{t.servFootPost}</p></section>

   <section id="gallery" className={`${sectionClass} overflow-hidden`}><SectionHead badge={t.galBadge} title={t.galTitle}/><p className="mb-8 max-w-2xl text-lg leading-relaxed text-foreground/70">{t.galIntro}</p><ProjectGallery projects={gallery} labels={{ ...t.filters, close: t.gClose, prev: t.gPrev, next: t.gNext }}/></section>

   <section className="border-y border-gold/10 bg-card/30"><div className={sectionClass}><SectionHead badge={t.baBadge} title={t.baTitle}/><BeforeAfter beforeLabel={t.baBefore} afterLabel={t.baAfter} aria={t.baAria}/><div className="mt-8 grid grid-cols-3 gap-3">{t.baChips.map((step, i)=><div key={step} className="process-chip"><span>0{i+1}</span><strong>{step}</strong></div>)}</div></div></section>

   <section className="gold-glow border-y border-gold/10"><FadeIn className={`${sectionClass} text-center`}><h2 className="section-title text-balance text-4xl md:text-6xl">{t.whyPre}<em className="italic text-gold-light">{t.whyEm}</em></h2><p className="mx-auto mt-7 max-w-3xl text-lg leading-relaxed text-foreground/70">{t.whyBody}</p></FadeIn></section>

   <section id="benefits" className={sectionClass}><SectionHead badge={t.benBadge} title={t.benTitle}/><div className="grid gap-6 md:grid-cols-3">{t.benCards.map(([title, body], i)=>{const Icon=benIcons[i];return <FadeIn key={title} delay={i*120} className={`${glass} premium-card p-8`}><span className="icon-badge"><Icon className="size-5" aria-hidden="true"/></span><h3 className="mt-7 font-heading text-xl font-medium tracking-wide">{title}</h3><p className="mt-4 leading-relaxed text-muted-foreground">{body}</p></FadeIn>})}</div></section>

   <section className={sectionClass}><SectionHead badge={t.homeBadge} title={t.homeTitle}/><VideoPlaceholder video="/images/grok-video-7d8aa104-3ae6-466a-be53-9592c6a9413d.mp4" image="/images/homeowner-poster.jpg" label="Play homeowner testimonial"/></section>

   <section id="work" className={sectionClass}><SectionHead badge={t.workBadge} title={t.workTitle}/><div className="flex flex-col gap-16">{t.workItems.map(([title, body], i)=><FadeIn key={title} className={`flex flex-col items-center gap-8 md:flex-row ${i%2?'md:flex-row-reverse':''}`}><div className={`${glass} premium-card aspect-[4/3] w-full overflow-hidden md:w-1/2`}><ParallaxMedia className="size-full"><Image src={workImgs[i]} alt={title} width={900} height={675} loading="lazy" sizes="(max-width: 768px) 100vw, 50vw" className="size-full object-cover"/></ParallaxMedia></div><div className="w-full md:w-1/2"><span className="font-serif text-6xl text-gold/30">0{i+1}</span><h3 className="section-title mt-3 text-3xl md:text-4xl">{title}</h3><p className="mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground">{body}</p></div></FadeIn>)}</div></section>

   <section id="about" className={sectionClass}><div className="grid items-center gap-10 md:grid-cols-2"><FadeIn className={`${glass} premium-card aspect-[4/5] overflow-hidden`}><Image src="/images/Photorealistic_portrait_of_a_confident_smiling_mid-1783818436382.png" alt="Ysaias, owner and cabinet installer" width={864} height={1160} loading="lazy" sizes="(max-width: 768px) 100vw, 50vw" className="size-full object-cover"/></FadeIn><FadeIn><Badge>{t.aboutBadge}</Badge><h2 className="section-title mt-5 text-balance text-4xl md:text-5xl">{t.aboutTitle}</h2><p className="mt-7 text-lg leading-relaxed text-foreground/75">{t.aboutBody}</p><ButtonLink className="mt-8">{t.aboutCta}</ButtonLink></FadeIn></div></section>

   <section className={sectionClass}><FadeIn className="liquid-glass subtle-texture rounded-3xl p-7 md:p-16"><h2 className="section-title text-center text-3xl md:text-4xl">{t.yearsTitle}</h2><div className="mt-10 grid gap-7 md:grid-cols-2 lg:grid-cols-4">{t.yearsPoints.map(p=><div key={p} className="flex items-start gap-3"><Check className="mt-1 shrink-0 text-gold" aria-hidden="true"/><p className="leading-relaxed text-foreground/75">{p}</p></div>)}</div></FadeIn></section>

   <section className={sectionClass}><SectionHead badge={t.saBadge} title={t.saTitle}/><div className="grid gap-6 md:grid-cols-3">{t.saCards.map(([title, body], i)=><FadeIn key={title} delay={i*120} className={`${glass} premium-card p-8`}><span className="icon-badge"><ShieldCheck className="size-5" aria-hidden="true"/></span><h3 className="mt-7 font-heading text-xl font-medium tracking-wide">{title}</h3><p className="mt-4 leading-relaxed text-muted-foreground">{body}</p></FadeIn>)}</div></section>

   <section className={sectionClass}><SectionHead badge={t.dayBadge} title={t.dayTitle}/><VideoPlaceholder video="/images/17246201-uhd_3840_2160_30fps.mp4" autoplay image="/images/kitchen-together-poster.jpg" label="Kitchen installation walkthrough"/></section>

   <section className={`${sectionClass} text-center`}><FadeIn><h2 className="section-title mx-auto max-w-5xl text-balance text-4xl md:text-6xl">{t.fhTitle}</h2><p className="mx-auto mt-7 max-w-3xl text-lg leading-relaxed text-foreground/70">{t.fhBody}</p></FadeIn></section>

   <section id="reviews" className={sectionClass}><SectionHead badge={t.revBadge} title={t.revTitle}/><div className="grid gap-6 md:grid-cols-3">{t.reviews.map(([name, place, quote], i)=><FadeIn key={name} delay={i*120} className={`${glass} premium-card flex flex-col p-8`}><div className="flex gap-1" aria-label="5 out of 5 stars">{Array.from({length:5}).map((_, j)=><Star key={j} className="fill-gold text-gold" aria-hidden="true"/>)}</div><blockquote className="mt-7 flex-1 text-lg leading-relaxed text-foreground/80">“{quote}”</blockquote><div className="mt-8 flex items-center gap-3"><span className="flex size-10 items-center justify-center rounded-full bg-card font-heading text-gold">{name[0]}</span><p className="text-sm"><strong>{name}</strong><br/><span className="text-muted-foreground">{place}</span></p></div></FadeIn>)}</div></section>

   <section className={sectionClass}><SectionHead badge={t.procBadge} title={t.procTitle}/><p className="text-lg text-muted-foreground">{t.procIntro}</p><div className="mt-12 grid gap-5 md:grid-cols-4">{t.procSteps.map((step, i)=><FadeIn key={step} delay={i*100} className="border-t border-gold/20 pt-5"><span className="font-serif text-5xl text-gold">0{i+1}</span><p className="mt-6 font-heading text-lg font-medium tracking-wide">{i===0?<a href={phoneHref}>{step}</a>:step}</p></FadeIn>)}</div><FadeIn className="mt-12 text-center"><ButtonLink className="px-12 py-5 text-lg">{t.procCta}</ButtonLink></FadeIn></section>

   <section id="faq" className={sectionClass}><FadeIn><h2 className="section-title mb-10 text-4xl md:text-6xl">{t.faqTitle}</h2></FadeIn><FAQList items={t.faqs}/></section>

   <section className="gold-glow px-5 pb-28 pt-24 text-center md:px-8 md:pb-12 md:pt-32"><FadeIn><h2 className="section-title mx-auto max-w-5xl text-balance text-4xl md:text-6xl">{t.finalTitle}</h2><p className="mt-6 text-lg text-foreground/70">{t.finalTag}</p><a href={phoneHref} className="mt-8 block font-serif text-4xl text-gold-light transition-transform hover:scale-[1.03] md:text-6xl">747.244.6687</a><ButtonLink className="mt-8">{t.finalCta}</ButtonLink></FadeIn><FadeIn className="mx-auto mt-16 w-full max-w-3xl"><p className="overline mx-auto w-fit">{t.mapLabel}</p><div className="liquid-glass mt-5 overflow-hidden rounded-2xl"><iframe title={t.mapLabel} className="map-frame" src="https://www.google.com/maps?q=San+Fernando+Valley,+Los+Angeles,+CA&z=10&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade"/></div></FadeIn><footer className="mx-auto mt-16 flex max-w-7xl flex-col items-center justify-between gap-4 border-t border-gold/20 pt-8 text-xs text-muted-foreground md:flex-row"><p>{t.footRights}</p><a href="mailto:ysaias101079@gmail.com" className="hover:text-gold">ysaias101079@gmail.com</a><p>{t.footServices}</p></footer></section>
  </main>
  <SmartCTA call={t.smartCall} sub={t.smartSub} />
  <WhatsAppFloat msg={t.waMsg} />
 </>
}

function WhatsAppFloat({ msg }: { msg: string }) {
 return <a href={`https://wa.me/17472446687?text=${encodeURIComponent(msg)}`} target="_blank" rel="noopener noreferrer" className="wa-float" aria-label="WhatsApp"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/></svg></a>
}

function VideoPlaceholder({ image, label, video, autoplay }: { image: string; label: string; video?: string; autoplay?: boolean }) {
 if (video && autoplay) return <FadeIn className="liquid-glass group relative mx-auto aspect-video max-w-4xl overflow-hidden rounded-2xl"><video src={video} poster={image} autoPlay loop muted playsInline preload="metadata" aria-label={label} className="size-full object-cover" /></FadeIn>
 if (video) return <FadeIn className="liquid-glass group relative mx-auto aspect-video max-w-4xl overflow-hidden rounded-2xl"><video src={video} poster={image} controls playsInline preload="metadata" aria-label={label} className="size-full object-cover" /></FadeIn>
 return <FadeIn className="liquid-glass group relative mx-auto aspect-video max-w-4xl overflow-hidden rounded-2xl"><Image src={image} alt="Kitchen cabinet installation video preview" fill loading="lazy" sizes="(max-width: 1024px) 100vw, 896px" className="object-cover opacity-70 transition-transform duration-500 group-hover:scale-105"/><button aria-label={label} className="liquid-glass-strong absolute left-1/2 top-1/2 flex size-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full text-gold transition-transform hover:scale-110 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"><Play className="translate-x-0.5 fill-current" aria-hidden="true"/></button></FadeIn> }
