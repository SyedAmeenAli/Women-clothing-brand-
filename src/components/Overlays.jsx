import React, { useEffect, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { X, Minus, Plus, Trash2, Search as SearchIcon } from 'lucide-react'
import Art, { palFor } from './Art.jsx'
import { useStore, inr } from '../store.jsx'
import { Btn, ProductCard } from './ui.jsx'
import { Logo } from './Header.jsx'

export function BagDrawer() {
  const s = useStore(); const nav = useNavigate()
  const [code, setCode] = useState(''); const [msg, setMsg] = useState('')
  const ship = s.subtotal - s.couponOff >= s.freeShip ? 0 : s.lines.length ? 149 : 0
  const pct = Math.min(100, (s.subtotal / s.freeShip) * 100)
  return (<>
    <div className={`scrim ${s.bagOpen ? 'on' : ''}`} onClick={() => s.setBagOpen(false)} />
    <aside className={`drawer r ${s.bagOpen ? 'on' : ''}`} aria-label="Shopping bag" aria-hidden={!s.bagOpen} {...(!s.bagOpen && { inert: '' })}>
      <div className="d-head"><h2 style={{ fontSize: 28 }}>Your Bag ({s.count})</h2><button className="ib" aria-label="Close bag" onClick={() => s.setBagOpen(false)}><X size={22} /></button></div>
      <div className="d-body">
        {s.lines.length === 0 ? <div className="empty"><span className="serif">Your bag is empty</span><p style={{ marginBottom: 24 }}>Discover something beautiful.</p><Btn to="/collections/new-in" onClick={() => s.setBagOpen(false)}>Shop New In</Btn></div> : <>
          <p style={{ fontSize: 13, marginTop: 12 }}>{s.subtotal >= s.freeShip ? 'You have complimentary shipping.' : `Add ${inr(s.freeShip - s.subtotal)} for complimentary shipping.`}</p>
          <div className="ship-bar"><i style={{ width: pct + '%' }} /></div>
          {s.lines.map(l => (
            <div className="line" key={l.i}>
              <Link to={`/products/${l.p.slug}`} className="th" onClick={() => s.setBagOpen(false)}><Art palette={palFor(l.p.palette, l.colour)} motif={l.p.motif} label="" /></Link>
              <div><h4>{l.p.title}</h4><small>{l.colour} · {l.size}</small>
                <div className="qty" style={{ transform: 'scale(.88)', transformOrigin: 'left' }}><button aria-label="Decrease" onClick={() => s.dispatch({ type: 'qty', i: l.i, qty: l.qty - 1 })}><Minus size={14} /></button><span>{l.qty}</span><button aria-label="Increase" onClick={() => s.dispatch({ type: 'qty', i: l.i, qty: l.qty + 1 })}><Plus size={14} /></button></div></div>
              <div style={{ textAlign: 'right', display: 'grid', justifyItems: 'end', alignContent: 'space-between' }}><b style={{ fontWeight: 500 }}>{inr(l.p.price * l.qty)}</b><button className="ib" aria-label={`Remove ${l.p.title}`} onClick={() => s.dispatch({ type: 'remove', i: l.i })}><Trash2 size={17} /></button></div>
            </div>))}
          <form style={{ display: 'flex', gap: 8, marginTop: 18 }} onSubmit={e => { e.preventDefault(); setMsg(s.applyCoupon(code) ? 'Coupon applied' : 'That code is not valid') }}>
            <input aria-label="Coupon code" className="chip" style={{ flex: 1, textAlign: 'left', padding: '0 12px' }} placeholder="Coupon code (try WELCOME10)" value={code} onChange={e => setCode(e.target.value)} />
            <button className="btn btn-outline" style={{ minHeight: 38, padding: '0 16px' }}>Apply</button></form>
          {msg && <small role="status" style={{ display: 'block', marginTop: 6 }}>{msg}</small>}
        </>}
      </div>
      {s.lines.length > 0 && <div className="d-foot">
        <div className="row"><span>Subtotal</span><span>{inr(s.subtotal)}</span></div>
        {s.mrpTotal > s.subtotal && <div className="row"><span>Savings on MRP</span><span>{inr(s.mrpTotal - s.subtotal)}</span></div>}
        {s.couponOff > 0 && <div className="row"><span>Coupon ({s.coupon})</span><span>− {inr(s.couponOff)}</span></div>}
        <div className="row"><span>Shipping</span><span>{ship ? inr(ship) : 'Free'}</span></div>
        <div className="row tot"><span>Total</span><span>{inr(s.subtotal - s.couponOff + ship)}</span></div>
        <Btn kind="primary" className="btn-block" style={{ width: '100%', marginTop: 14 }} onClick={() => { s.setBagOpen(false); nav('/checkout') }}>Checkout</Btn>
      </div>}
    </aside>
  </>)
}

export function SearchOverlay() {
  const s = useStore(); const [q, setQ] = useState(''); const ref = useRef()
  useEffect(() => { if (s.searchOpen) setTimeout(() => ref.current?.focus(), 80) }, [s.searchOpen])
  const t = q.trim().toLowerCase()
  const res = !s.searchOpen ? [] : t ? s.visible.filter(p => (p.title + ' ' + p.category + ' ' + p.variants.map(v => v.colour).join(' ')).toLowerCase().includes(t)) : s.visible.filter(p => p.bestseller).slice(0, 4)
  return (
    <div className={`search ${s.searchOpen ? 'on' : ''}`} role="dialog" aria-label="Search" aria-hidden={!s.searchOpen} {...(!s.searchOpen && { inert: '' })} onClick={e => { if (e.target.closest('.wrap') === null) s.setSearchOpen(false) }}>
      <div className="wrap" style={{ paddingBlock: 16 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}><Logo /><button className="ib" aria-label="Close search" onClick={() => s.setSearchOpen(false)}><X size={24} /></button></div>
        <div className="s-in"><SearchIcon size={24} /><input ref={ref} value={q} onChange={e => setQ(e.target.value)} placeholder="Search lehengas, sarees, colours…" aria-label="Search products" /></div>
        <span className="label" style={{ color: 'var(--taupe)', display: 'block', marginBottom: 20 }}>{t ? `${res.length} result${res.length === 1 ? '' : 's'}` : 'Popular right now'}</span>
        {t && res.length === 0 ? <div className="empty"><span className="serif">Nothing found for “{q}”</span><p>Try “lehenga”, “saree” or a colour such as “wine”.</p></div>
          : <div className="s-res" onClick={() => s.setSearchOpen(false)}>{res.map((p, i) => <ProductCard key={p.id} p={p} i={i} />)}</div>}
      </div>
    </div>)
}
export const Toast = () => { const s = useStore(); return <div className={`toast ${s.toast ? 'on' : ''}`} role="status" aria-live="polite">{s.toast?.msg}</div> }
