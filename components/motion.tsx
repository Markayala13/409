'use client'

import Image from 'next/image'
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { createPortal } from 'react-dom'

type Direction = 'up' | 'left' | 'right' | 'none'

export function ArchitecturalCanvas() {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const canvas = ref.current
    if (!canvas || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    let frame = 0, running = true, width = 0, height = 0
    const resize = () => {
      const dpr = Math.min(devicePixelRatio, 1.5)
      width = canvas.clientWidth; height = canvas.clientHeight
      canvas.width = width * dpr; canvas.height = height * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    const draw = (time: number) => {
      if (!running) return
      ctx.clearRect(0, 0, width, height)
      const t = time * 0.00012
      ctx.lineWidth = 1
      for (let i = 0; i < 7; i++) {
        const y = height * (.2 + i * .105) + Math.sin(t * 3 + i) * 9
        ctx.beginPath()
        ctx.strokeStyle = `rgba(227,197,88,${.08 + i * .012})`
        ctx.moveTo(-20, y)
        ctx.bezierCurveTo(width * .26, y - 38, width * .62, y + 34, width + 20, y - 12)
        ctx.stroke()
      }
      const sweep = (Math.sin(t * 2) + 1) * .5 * width
      const gradient = ctx.createLinearGradient(sweep - 130, 0, sweep + 130, 0)
      gradient.addColorStop(0, 'rgba(255,212,0,0)'); gradient.addColorStop(.5, 'rgba(255,212,0,.22)'); gradient.addColorStop(1, 'rgba(255,212,0,0)')
      ctx.strokeStyle = gradient; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(sweep - 180, height * .1); ctx.lineTo(sweep + 80, height * .88); ctx.stroke()
      ctx.strokeStyle = 'rgba(245,245,240,.09)'; ctx.lineWidth = .8
      ;[[.08,.18,.36,.18],[.62,.12,.92,.12],[.72,.72,.94,.72],[.12,.78,.42,.78]].forEach(([x1,y1,x2,y2])=>{ctx.beginPath();ctx.moveTo(width*x1,height*y1);ctx.lineTo(width*x2,height*y2);ctx.stroke()})
      frame = requestAnimationFrame(draw)
    }
    const observer = new IntersectionObserver(([entry]) => { running = entry.isIntersecting; if (running) frame = requestAnimationFrame(draw); else cancelAnimationFrame(frame) })
    resize(); addEventListener('resize', resize); observer.observe(canvas); frame = requestAnimationFrame(draw)
    return () => { running = false; cancelAnimationFrame(frame); observer.disconnect(); removeEventListener('resize', resize) }
  }, [])
  return <canvas ref={ref} className="architectural-canvas" aria-hidden="true" />
}

export function FadeIn({ children, delay = 0, className = '', direction = 'up' }: { children: ReactNode; delay?: number; className?: string; direction?: Direction }) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const node = ref.current
    if (!node) return
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setVisible(true)
        observer.disconnect()
      }
    }, { threshold: 0.1, rootMargin: '0px 0px -5% 0px' })
    observer.observe(node)
    return () => observer.disconnect()
  }, [])
  const style = { '--reveal-delay': `${delay}ms` } as CSSProperties
  return <div ref={ref} style={style} data-direction={direction} className={`precision-reveal ${visible ? 'is-visible' : ''} ${className}`}>{children}</div>
}

export function ParallaxMedia({ children, className = '' }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const node = ref.current
    if (!node || matchMedia('(prefers-reduced-motion: reduce)').matches || matchMedia('(max-width: 767px)').matches) return
    let frame = 0
    const update = () => {
      const rect = node.getBoundingClientRect()
      const progress = (rect.top + rect.height / 2 - innerHeight / 2) / innerHeight
      node.style.setProperty('--parallax-y', `${Math.max(-18, Math.min(18, progress * -24))}px`)
      frame = 0
    }
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update) }
    update()
    addEventListener('scroll', onScroll, { passive: true })
    return () => { removeEventListener('scroll', onScroll); if (frame) cancelAnimationFrame(frame) }
  }, [])
  return <div ref={ref} className={`parallax-media ${className}`}>{children}</div>
}

export function ScrollProgress() {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    let frame = 0
    const update = () => {
      const max = document.documentElement.scrollHeight - innerHeight
      ref.current?.style.setProperty('--scroll-progress', `${max > 0 ? scrollY / max : 0}`)
      frame = 0
    }
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update) }
    update()
    addEventListener('scroll', onScroll, { passive: true })
    return () => { removeEventListener('scroll', onScroll); if (frame) cancelAnimationFrame(frame) }
  }, [])
  return <div ref={ref} className="scroll-progress" aria-hidden="true" />
}

export function AnimatedWords({ text, className = '', delay = 0 }: { text: string; className?: string; delay?: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const node = ref.current
    if (!node) return
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setVisible(true); observer.disconnect() }
    }, { threshold: 0.35 })
    observer.observe(node)
    return () => observer.disconnect()
  }, [])
  return <span ref={ref} className={`animated-words ${visible ? 'is-visible' : ''} ${className}`}>{text.split(' ').map((word, index) => <span className="word-mask" key={`${word}-${index}`}><span style={{ '--word-delay': `${delay + index * 65}ms` } as CSSProperties}>{word}</span></span>)}</span>
}

export function CountUp({ end, prefix = '', suffix = '' }: { end: number; prefix?: string; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const [value, setValue] = useState(0)
  useEffect(() => {
    const node = ref.current
    if (!node) return
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) { setValue(end); observer.disconnect(); return }
      const start = performance.now()
      const tick = (now: number) => {
        const progress = Math.min((now - start) / 2200, 1)
        setValue(Math.round(end * (1 - Math.pow(1 - progress, 3))))
        if (progress < 1) requestAnimationFrame(tick)
      }
      requestAnimationFrame(tick)
      observer.disconnect()
    }, { threshold: 0.5 })
    observer.observe(node)
    return () => observer.disconnect()
  }, [end])
  return <span ref={ref}>{prefix}{value}{suffix}</span>
}

export function MobileMenu({ links = [['Services','services'],['Our Work','gallery'],['Benefits','benefits'],['About','about'],['Reviews','reviews'],['FAQ','faq']], closeLabel = 'Close', callLabel = 'Call 747.244.6687' }: { links?: string[][]; closeLabel?: string; callLabel?: string }) {
  const [open, setOpen] = useState(false)
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])
  useEffect(() => { document.body.style.overflow = open ? 'hidden' : ''; return () => { document.body.style.overflow = '' } }, [open])
  const panel = <div className={`mobile-menu ${open ? 'is-open' : ''}`} aria-hidden={!open}><button className="menu-close" onClick={() => setOpen(false)} aria-label="Close navigation menu">{closeLabel}</button><nav aria-label="Mobile navigation">{links.map(([label,id],i)=><a key={id} href={`#${id}`} onClick={() => setOpen(false)}><span>0{i+1}</span>{label}</a>)}</nav><a className="mobile-menu-call" href="tel:7472446687">{callLabel}</a></div>
  return <><button className="menu-trigger md:hidden" onClick={() => setOpen(true)} aria-label="Open navigation menu"><span/><span/></button>{mounted && createPortal(panel, document.body)}</>
}

export function ProjectGallery({ projects, labels = {} }: { projects: string[][]; labels?: Record<string, string> }) {
  const [filter,setFilter]=useState('All'), [selected,setSelected]=useState<number|null>(null)
  const filtered=projects.filter(p=>filter==='All'||p[2]===filter)
  const filters=['All','Completed','In Progress','Vanity']
  const lbl=(k:string)=>labels[k]??k
  useEffect(()=>{document.body.style.overflow=selected===null?'':'hidden';return()=>{document.body.style.overflow=''}},[selected])
  return <><div className="project-filters" role="group" aria-label="Filter projects">{filters.map(f=><button key={f} className={filter===f?'active':''} onClick={()=>setFilter(f)}>{lbl(f)}</button>)}</div><div className="project-grid">{filtered.map((p,i)=><button className="project-tile" key={p[0]} onClick={()=>setSelected(i)} aria-label={p[1]}><Image src={p[0]} alt={p[1]} fill sizes="(max-width: 767px) 100vw, 50vw" className="object-cover"/><span className="project-index">{String(i+1).padStart(2,'0')} / {String(filtered.length).padStart(2,'0')}</span><span className="project-meta"><strong>{lbl(p[2])}</strong>{p[1]}</span></button>)}</div>{selected!==null&&<div className="project-lightbox" role="dialog" aria-modal="true" aria-label="Project image viewer"><button onClick={()=>setSelected(null)} className="lightbox-close">{lbl('close')}</button><button onClick={()=>setSelected((selected-1+filtered.length)%filtered.length)} className="lightbox-prev" aria-label={lbl('prev')}>‹</button><Image src={filtered[selected][0]} alt={filtered[selected][1]} width={1200} height={896} sizes="100vw"/><button onClick={()=>setSelected((selected+1)%filtered.length)} className="lightbox-next" aria-label={lbl('next')}>›</button><p>{filtered[selected][1]}</p></div>}</>
}

export function BeforeAfter({ beforeLabel = 'Installation', afterLabel = 'Finished', aria = 'Compare installation and finished kitchen' }: { beforeLabel?: string; afterLabel?: string; aria?: string }) {
  const [position, setPosition] = useState(50)
  return <div className="before-after"><Image src="/images/client-kitchen-03.png" alt="Completed gray kitchen after cabinet installation" fill sizes="(max-width: 767px) 100vw, 66vw" className="object-cover"/><div className="before-layer" style={{ clipPath: `inset(0 ${100-position}% 0 0)` }}><Image src="/images/client-kitchen-02.png" alt="Kitchen during cabinet installation" fill sizes="(max-width: 767px) 100vw, 66vw" className="object-cover"/></div><div className="compare-label before">{beforeLabel}</div><div className="compare-label after">{afterLabel}</div><input type="range" min="8" max="92" value={position} onChange={e=>setPosition(Number(e.target.value))} aria-label={aria}/><div className="compare-handle" style={{ left: `${position}%` }} aria-hidden="true"><span>↔</span></div></div>
}

export function SmartCTA({ call = 'Call for a free estimate', sub = '3-day installation' }: { call?: string; sub?: string }) {
  const [show, setShow] = useState(false)
  useEffect(() => { const update=()=>setShow(scrollY>innerHeight*.75 && scrollY<document.documentElement.scrollHeight-innerHeight*1.4); update(); addEventListener('scroll',update,{passive:true}); return()=>removeEventListener('scroll',update) },[])
  return <div className={`smart-cta ${show?'is-visible':''}`}><a href="tel:7472446687">{call}</a><span>{sub}</span></div>
}

export function FAQList({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState(0)
  return <div className="flex flex-col gap-3">{items.map((item, i) => <FadeIn key={item.q} delay={i * 55} direction={i % 2 ? 'right' : 'left'}><div className="liquid-glass premium-card rounded-2xl"><button className="group flex w-full items-center justify-between gap-4 px-5 py-5 text-left font-heading text-lg font-semibold uppercase focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold md:px-7" onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i}><span className="transition-colors duration-300 group-hover:text-gold">{item.q}</span><span className={`faq-plus text-gold ${open === i ? 'is-open' : ''}`} aria-hidden="true">+</span></button><div className={`accordion-grid ${open === i ? 'is-open' : ''}`}><div><p className="px-5 pb-5 leading-relaxed text-muted-foreground md:px-7 md:pb-7">{item.a}</p></div></div></div></FadeIn>)}</div>
}
