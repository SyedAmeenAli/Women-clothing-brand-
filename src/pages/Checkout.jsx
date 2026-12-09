import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { CheckCircle2 } from 'lucide-react'
import Art, { palFor } from '../components/Art.jsx'
import { Btn } from '../components/ui.jsx'
import { useStore, inr } from '../store.jsx'

const rules = {
  email: v => /^\S+@\S+\.\S+$/.test(v) || 'Enter a valid email address',
  phone: v => /^[6-9]\d{9}$/.test(v) || 'Enter a 10-digit Indian mobile number',
  name: v => v.trim().length > 1 || 'Please enter your full name',
  addr: v => v.trim().length > 5 || 'Please enter your street address',
  city: v => v.trim().length > 1 || 'Enter your city',
  state: v => v.trim().length > 1 || 'Enter your state',
  pin: v => /^[1-9]\d{5}$/.test(v) || 'Enter a valid 6-digit pincode',
}
export default function Checkout() {
  const s = useStore()
  const [f, setF] = useState({ email: '', phone: '', name: '', addr: '', city: '', state: '', pin: '' }); const [err, setErr] = useState({}); const [ship, setShip] = useState('std'); const [pay, setPay] = useState('upi'); const [done, setDone] = useState(null); const [busy, setBusy] = useState(false)
  const [code, setCode] = useState(''); const [cm, setCm] = useState('')
  const shipCost = ship === 'exp' ? 249 : (s.subtotal - s.couponOff >= s.freeShip ? 0 : 149)
  const total = s.subtotal - s.couponOff + shipCost
  const set = k => e => { setF({ ...f, [k]: e.target.value }); if (err[k]) setErr({ ...err, [k]: null }) }
  const Fld = ({ k, label, ...p }) => <div className={`fld ${err[k] ? 'bad' : ''}`}><label htmlFor={k}>{label}</label><input id={k} value={f[k]} onChange={set(k)} aria-invalid={!!err[k]} aria-describedby={err[k] ? k + 'e' : undefined} {...p} />{err[k] && <span id={k + 'e'} className="err" role="alert">{err[k]}</span>}</div>
  const submit = e => {
    e.preventDefault(); const er = {}; for (const k in rules) { const r = rules[k](f[k]); if (r !== true) er[k] = r } setErr(er)
    if (Object.keys(er).length) { document.getElementById(Object.keys(er)[0])?.focus(); return }
    setBusy(true)
    // DEMO: no payment gateway is connected; this records a clearly-labelled test order only.
    setTimeout(() => { const order = { id: 'DEMO-' + Math.floor(100000 + Math.random() * 900000), date: new Date().toISOString(), customer: f, lines: s.lines.map(l => ({ title: l.p.title, colour: l.colour, size: l.size, qty: l.qty, price: l.p.price })), total, pay, ship, status: 'Test order' }
      s.dispatch({ type: 'placeOrder', order }); setDone(order); setBusy(false); window.scrollTo(0, 0) }, 700)
  }
  if (done) return <div className="wrap pg pt" style={{ textAlign: 'center', margin: 'auto' }}><CheckCircle2 size={44} style={{ margin: 'auto', color: 'var(--oxblood)' }} /><h1 className="h-m" style={{ marginTop: 20 }}>Test order recorded</h1>
    <p>Order <b>{done.id}</b> · {inr(done.total)}</p><p><b>This was a demo checkout.</b> No payment was taken and no real order was placed. Connect a payment gateway to go live.</p><div style={{ marginTop: 28, display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}><Btn to="/collections/new-in">Continue shopping</Btn><Btn to="/admin" kind="outline">View in admin</Btn></div></div>
  if (!s.lines.length) return <div className="wrap empty" style={{ paddingBlock: 120 }}><span className="serif">Your bag is empty</span><Btn to="/collections/new-in">Shop New In</Btn></div>
  return (<div className="wrap co pt">
    <form onSubmit={submit} noValidate>
      <h1 className="h-m">Checkout</h1>
      <div className="demo" style={{ marginTop: 16 }}><b>Demo checkout.</b> No payment gateway is connected — nothing will be charged.</div>
      <h2>Contact</h2><Fld k="email" label="Email" type="email" autoComplete="email" /><Fld k="phone" label="Mobile number" inputMode="numeric" maxLength={10} autoComplete="tel-national" />
      <h2>Delivery address</h2><Fld k="name" label="Full name" autoComplete="name" /><Fld k="addr" label="Address" autoComplete="street-address" /><div className="f2"><Fld k="city" label="City" /><Fld k="state" label="State" /></div><Fld k="pin" label="Pincode" inputMode="numeric" maxLength={6} autoComplete="postal-code" />
      <h2>Delivery</h2>
      {[['std', 'Standard · 3–5 business days', s.subtotal - s.couponOff >= s.freeShip ? 'Free' : '₹149'], ['exp', 'Express · 1–2 business days', '₹249']].map(([k, n, p]) => <label key={k} className={`opt ${ship === k ? 'on' : ''}`}><span><input type="radio" name="ship" checked={ship === k} onChange={() => setShip(k)} />{n}</span><b style={{ fontWeight: 500 }}>{p}</b></label>)}
      <h2>Payment</h2>
      {[['upi', 'UPI'], ['card', 'Credit / Debit card'], ['nb', 'Net banking'], ['cod', 'Cash on delivery']].map(([k, n]) => <label key={k} className={`opt ${pay === k ? 'on' : ''}`}><span><input type="radio" name="pay" checked={pay === k} onChange={() => setPay(k)} />{n}</span></label>)}
      <small style={{ color: 'var(--taupe)', display: 'block', marginBottom: 20 }}>Demo only — no card or UPI details are collected here.</small>
      <button className="btn btn-primary btn-block" disabled={busy}>{busy ? 'Placing test order…' : `Place test order · ${inr(total)}`}</button>
    </form>
    <aside className="sum" aria-label="Order summary"><h2 style={{ fontSize: 28, margin: '0 0 16px' }}>Order summary</h2>
      {s.lines.map(l => <div className="line" key={l.i} style={{ gridTemplateColumns: '64px 1fr auto' }}><div className="th"><Art palette={palFor(l.p.palette, l.colour)} motif={l.p.motif} label="" /></div><div><h4 style={{ fontSize: 17 }}>{l.p.title}</h4><small>{l.colour} · {l.size} · Qty {l.qty}</small></div><b style={{ fontWeight: 500 }}>{inr(l.p.price * l.qty)}</b></div>)}
      <form style={{ display: 'flex', gap: 8, margin: '16px 0' }} onSubmit={e => { e.preventDefault(); setCm(s.applyCoupon(code) ? 'Coupon applied' : 'That code is not valid') }}><input aria-label="Coupon code" className="chip" style={{ flex: 1, textAlign: 'left', padding: '0 12px' }} placeholder="Coupon code" value={code} onChange={e => setCode(e.target.value)} /><button className="btn btn-outline" style={{ minHeight: 38, padding: '0 16px' }}>Apply</button></form>{cm && <small role="status">{cm}</small>}
      <div className="row"><span>Subtotal</span><span>{inr(s.subtotal)}</span></div>{s.couponOff > 0 && <div className="row"><span>Coupon</span><span>− {inr(s.couponOff)}</span></div>}<div className="row"><span>Shipping</span><span>{shipCost ? inr(shipCost) : 'Free'}</span></div><div className="row tot"><span>Total</span><span>{inr(total)}</span></div></aside>
  </div>)
}
