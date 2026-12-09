import React, { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Search, Heart, User, ShoppingBag, Menu, X, ChevronDown, ArrowRight } from 'lucide-react'
import Art from './Art.jsx'
import { useStore } from '../store.jsx'
import { Btn } from './ui.jsx'

export const NAV = [
  { name: 'New In', to: '/collections/new-in', cols: [['Shop by style', ['Just Landed', 'Festive Edit', 'Evening Silhouettes']], ['Featured', ['Best Sellers', 'The Ivory Story']]], cap: 'JUST LANDED.', palette: 'blush', motif: 'saree' },
  { name: 'Lehengas', to: '/collections/lehengas', cols: [['Shop by style', ['Bridal Lehengas', 'Festive Lehengas', 'Embroidered Lehengas', 'Lightweight Lehengas', 'Contemporary Lehengas']], ['Featured', ['New Arrivals', 'Best Sellers', 'The Bridal Edit']]], cap: 'A STUDY IN DETAIL.', palette: 'wine', motif: 'lehenga' },
  { name: 'Sarees', to: '/collections/sarees', cols: [['Shop by fabric', ['Tulle Sarees', 'Organza Sarees', 'Silk Sarees', 'Embellished Sarees']], ['Featured', ['New Arrivals', 'Best Sellers', 'The Ivory Story']]], cap: 'DRAPED IN LIGHT.', palette: 'champagne', motif: 'saree' },
  { name: 'Suit Sets', to: '/collections/suit-sets', cols: [['Shop by style', ['Straight Suits', 'Anarkali Suits', 'Chikankari Sets', 'Embroidered Sets']], ['Featured', ['New Arrivals', 'Best Sellers', 'Zardozi Revival']]], cap: 'TAILORED TRADITION.', palette: 'olive', motif: 'suit' },
  { name: 'Co-ord Sets', to: '/collections/co-ord-sets', cols: [['Shop by style', ['Jacket Sets', 'Skirt Sets', 'Trouser Sets']], ['Featured', ['New Arrivals', 'Modern Heirlooms']]], cap: 'MODERN HEIRLOOMS.', palette: 'ivory', motif: 'coord' },
  { name: 'Festive', to: '/collections/festive', cols: [['Shop the edit', ['The Festive Collection', 'Evening Silhouettes', 'Zardozi Revival']], ['Featured', ['New Arrivals', 'Best Sellers']]], cap: 'LIGHT, CAUGHT.', palette: 'emerald', motif: 'lehenga' },
  { name: 'Bridal', to: '/collections/bridal', cols: [['Shop the edit', ['The Bridal Edit', 'Bridal Lehengas', 'Bridal Sarees']], ['Featured', ['New Arrivals', 'Book a consultation']]], cap: 'THE BRIDAL EDIT.', palette: 'wine', motif: 'lehenga' },
]
export const Logo = () => <Link to="/" className="logo" aria-label="Bouquet — The Ethnic Edit, home"><b>Bouquet</b><small>The Ethnic Edit</small></Link>

export default function Header() {
  const s = useStore(); const loc = useLocation()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(null)
  const [mob, setMob] = useState(false)
  const [acc, setAcc] = useState(null)
  const t = useRef(); const bumpRef = useRef(0)
  useEffect(() => { let tick = false; const f = () => { if (tick) return; tick = true; requestAnimationFrame(() => { setScrolled(window.scrollY > 24); tick = false }) }; f(); window.addEventListener('scroll', f, { passive: true }); return () => window.removeEventListener('scroll', f) }, [])
  useEffect(() => { setOpen(null); setMob(false) }, [loc.pathname])
  useEffect(() => { document.body.classList.toggle('lock', mob || s.bagOpen || s.searchOpen); return () => document.body.classList.remove('lock') }, [mob, s.bagOpen, s.searchOpen])
  useEffect(() => { const k = e => { if (e.key === 'Escape') { setOpen(null); setMob(false); s.setBagOpen(false); s.setSearchOpen(false) } }; window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k) }, [])
  const enter = n => { clearTimeout(t.current); t.current = setTimeout(() => setOpen(n), open ? 0 : 120) }
  const leave = () => { clearTimeout(t.current); t.current = setTimeout(() => setOpen(null), 160) }
  const cur = NAV.find(n => n.name === open)
  return (<>
    <header className={`hdr ${scrolled ? 'scrolled' : ''}`} onMouseLeave={leave}>
      <div className="hdr-in">
        <div style={{ display: 'flex' }}><button className="ib menu-btn" aria-label="Open menu" onClick={() => setMob(true)}><Menu size={22} /></button><Logo /></div>
        <nav className="nav" aria-label="Primary">
          {NAV.map(n => (
            <div key={n.name} onMouseEnter={() => enter(n.name)} onFocus={() => setOpen(n.name)}>
              <Link className={`top ${loc.pathname === n.to ? 'on' : ''}`} to={n.to} aria-haspopup="true" aria-expanded={open === n.name}
                onKeyDown={e => { if (e.key === 'ArrowDown') { e.preventDefault(); setOpen(n.name) } }}>{n.name}</Link>
            </div>))}
        </nav>
        <div className="icons">
          <button className="ib" aria-label="Search" onClick={() => s.setSearchOpen(true)}><Search size={20} /></button>
          <Link className="ib hide-m" to="/wishlist" aria-label={`Wishlist, ${s.wishlist.length} items`}><Heart size={20} />{s.wishlist.length > 0 && <span className="n">{s.wishlist.length}</span>}</Link>
          <Link className="ib hide-m" to="/account" aria-label="Account"><User size={20} /></Link>
          <button className="ib" aria-label={`Bag, ${s.count} items`} onClick={() => s.setBagOpen(true)}><ShoppingBag size={20} /><span key={s.bump} className={`n ${s.bump ? 'bump' : ''}`}>{s.count}</span></button>
        </div>
      </div>
      <div className={`mega ${cur ? 'open' : ''}`} style={{ top: 'var(--hdr)' }} onMouseEnter={() => clearTimeout(t.current)} onMouseLeave={leave} aria-hidden={!cur}>
        {cur && <div className="mega-in" key={cur.name}>
          {cur.cols.map(([h, items]) => <div key={h}><h4>{h}</h4><ul>{items.map(i => <li key={i}><Link to={cur.to}>{i}</Link></li>)}</ul></div>)}
          {cur.cols.length < 2 && <div />}
          <div><Link to={cur.to} className="mega-img"><Art palette={cur.palette} motif={cur.motif} variant={1} view="front" label="" /></Link></div>
          <div className="mega-cap"><span className="serif">{cur.cap}</span><Link className="tlink" to={cur.to}>Explore {cur.name}<ArrowRight size={14} /></Link>
            <div style={{ marginTop: 22, width: '62%', aspectRatio: '1', overflow: 'hidden' }}><Art palette={cur.palette} motif={cur.motif} view="macro" variant={2} label="" /></div></div>
        </div>}
      </div>
    </header>
    <div className={`scrim ${mob ? 'on' : ''}`} onClick={() => setMob(false)} />
    <aside className={`drawer l ${mob ? 'on' : ''}`} aria-label="Menu" aria-hidden={!mob} {...(!mob && { inert: '' })}>
      <div className="d-head"><Logo /><button className="ib" aria-label="Close menu" onClick={() => setMob(false)}><X size={22} /></button></div>
      <div className="d-body">
        <button className="btn btn-outline btn-block" style={{ marginTop: 12 }} onClick={() => { setMob(false); s.setSearchOpen(true) }}><Search size={16} /> Search</button>
        {NAV.map(n => (
          <div className="acc" key={n.name}>
            <button aria-expanded={acc === n.name} onClick={() => setAcc(acc === n.name ? null : n.name)}>{n.name}<ChevronDown size={18} style={{ transform: acc === n.name ? 'rotate(180deg)' : '', transition: 'transform .25s' }} /></button>
            {acc === n.name && <ul>{[['View all', null], ...n.cols.flatMap(c => c[1].map(i => [i, 1]))].map(([i]) => <li key={i}><Link to={n.to}>{i}</Link></li>)}</ul>}
          </div>))}
        <div className="m-links">
          <Link to="/account"><User size={18} /> Account</Link>
          <Link to="/wishlist"><Heart size={18} /> Wishlist ({s.wishlist.length})</Link>
          <button onClick={() => { setMob(false); s.setBagOpen(true) }} style={{ textAlign: 'left', display: 'flex', gap: 12, alignItems: 'center', minHeight: 48 }}><ShoppingBag size={18} /> Bag ({s.count})</button>
        </div>
      </div>
    </aside>
  </>)
}
