import React, { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { Heart, Plus, ArrowRight } from 'lucide-react'
import Art, { palFor } from './Art.jsx'
import { useStore, inr, totalStock } from '../store.jsx'
import { COLOURS } from '../data/seed.js'

export function useReveal() {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current; if (!el) return
    if (!('IntersectionObserver' in window)) { el.classList.add('in'); return }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.classList.add('in'); io.disconnect() } }, { rootMargin: '0px 0px -8% 0px' })
    io.observe(el); return () => io.disconnect()
  }, [])
  return ref
}
export const Rv = ({ as: T = 'div', className = '', delay = 0, children, ...p }) => { const r = useReveal(); return <T ref={r} className={`rv ${className}`} style={{ transitionDelay: delay + 'ms' }} {...p}>{children}</T> }
export const Mask = ({ className = '', children }) => { const r = useReveal(); return <div ref={r} className={`mask ${className}`}>{children}</div> }
export const TLink = ({ to, children }) => <Link className="tlink" to={to}>{children}<ArrowRight size={14} /></Link>
export const Btn = ({ to, kind = 'primary', children, arrow = true, className = '', ...p }) => {
  const cls = `btn btn-${kind} ${className}`
  const inner = <>{children}{arrow && <ArrowRight size={15} />}</>
  return to ? <Link to={to} className={cls} {...p}>{inner}</Link> : <button className={cls} {...p}>{inner}</button>
}

export function ProductCard({ p, i = 0 }) {
  const s = useStore(); const wished = s.wishlist.includes(p.id)
  const out = totalStock(p) === 0
  const firstAvail = (() => { for (const v of p.variants) for (const [sz, n] of Object.entries(v.sizes)) if (n > 0) return { colour: v.colour, size: sz } })()
  const quick = e => { e.preventDefault(); if (out) return; s.add(p.id, firstAvail.colour, firstAvail.size) }
  const pal = palFor(p.palette, p.variants[0].colour)
  return (
    <Rv className="card" delay={(i % 4) * 60}>
      <Link to={`/products/${p.slug}`} className="card-img" aria-label={`${out ? 'Sold out' : p.isNew ? 'New' : ''} ${p.title}`.trim()}>
        <Art palette={pal} motif={p.motif} variant={i} label="" />
        <Art palette={pal} motif={p.motif} view="back" variant={i + 1} label="" />
        {out ? <span className="tag">Sold out</span> : p.isNew && <span className="tag">New</span>}
      </Link>
      <button className={`heart ${wished ? 'on' : ''}`} onClick={() => s.toggleWish(p.id)} aria-pressed={wished} aria-label={wished ? 'Remove from wishlist' : 'Add to wishlist'}><Heart size={20} /></button>
      <div className="qa"><button onClick={quick} disabled={out}>{out ? 'Sold out' : 'Quick add'}</button><Link to={`/products/${p.slug}`} style={{ flex: 1, display: 'grid', placeItems: 'center', background: 'var(--ivory)', minHeight: 42, font: '500 11px/1 var(--sans)', letterSpacing: '.14em', textTransform: 'uppercase' }}>Quick view</Link></div>
      {!out && <button className="mob-add" onClick={quick} aria-label={`Quick add ${p.title}`}><Plus size={20} /></button>}
      <div className="card-info">
        <h2><Link to={`/products/${p.slug}`}>{p.title}</Link></h2>
        <div className="price">{inr(p.price)}{p.mrp > p.price && <s>{inr(p.mrp)}</s>}</div>
        <div className="sw" aria-label="Available colours">{p.variants.map(v => <i key={v.colour} title={v.colour} style={{ background: COLOURS[v.colour] }} />)}</div>
      </div>
    </Rv>
  )
}
