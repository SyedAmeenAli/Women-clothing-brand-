import React, { useEffect, useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Heart, Minus, Plus, ChevronDown, Truck, RotateCcw, ShieldCheck, Sparkles, ArrowRight, Ruler, Rotate3d, ShoppingBag } from 'lucide-react'
import Art, { palFor } from '../components/Art.jsx'
import Viewer360 from '../components/Viewer360.jsx'
import { ProductCard, Btn } from '../components/ui.jsx'
import { useStore, stockOf, inr } from '../store.jsx'
import { COLOURS, SIZES } from '../data/seed.js'

const VIEWS = [['front', 0, 'Front'], ['back', 1, 'Back'], ['front', 2, 'Side'], ['macro', 3, 'Embroidery detail']]
export default function Product() {
  const { slug } = useParams(); const s = useStore()
  const p = s.products.find(x => x.slug === slug && !x.hidden)
  const [colourSel, setColour] = useState(null); const [size, setSize] = useState(null); const [qty, setQty] = useState(1)
  const [view, setView] = useState(0); const [v360, setV360] = useState(false); const [pin, setPin] = useState(''); const [pinMsg, setPinMsg] = useState(''); const [man, setMan] = useState(null)
  useEffect(() => { if (p) { setColour(null); setSize(null); setQty(1); setView(0); setV360(false); window.scrollTo(0, 0) } }, [slug])
  useEffect(() => { setMan(null); if (p?.has360) fetch(`/assets/products/${p.slug}/360/manifest.json`).then(r => r.ok ? r.json() : null).then(setMan).catch(() => {}) }, [slug])
  const related = useMemo(() => s.visible.filter(x => p && x.id !== p.id && x.category === p.category).concat(s.visible.filter(x => p && x.id !== p.id && x.category !== p.category)).slice(0, 4), [s.visible, p])
  const colour = p ? (colourSel && p.variants.some(v => v.colour === colourSel) ? colourSel : (p.variants.find(v => Object.values(v.sizes).some(n => n > 0))?.colour || p.variants[0].colour)) : null
  if (!p) return <div className="wrap empty" style={{ paddingBlock: 120 }}><span className="serif">This piece isn't available</span><Btn to="/collections/new-in">Shop New In</Btn></div>
  const pal = palFor(p.palette, colour); const st = size ? stockOf(p, colour, size) : null
  const vr = p.variants.find(v => v.colour === colour); const wished = s.wishlist.includes(p.id)
  const off = Math.round((1 - p.price / p.mrp) * 100)
  const add = () => { if (!size) { s.notify('Please select a size'); document.getElementById('sizes')?.scrollIntoView({ block: 'center', behavior: 'smooth' }); return } s.add(p.id, colour, size, qty) }
  const keyOf = c => c.toLowerCase().replace(/\s+/g, '-')
  const checkPin = () => setPinMsg(/^[1-9]\d{5}$/.test(pin) ? `Delivery to ${pin}: estimated 3–5 business days (demo estimate).` : 'Enter a valid 6-digit pincode.')
  const addLabel = size && st === 0 ? 'Out of stock' : 'Add to bag'
  return (<div className="pt wrap">
    <div className="crumbs" style={{ padding: '20px 0' }}><Link to="/">Home</Link> / <Link to={`/collections/${p.category}`}>{p.category.replace('-', ' ')}</Link> / {p.title}</div>
    <div className="pdp">
      <div className="gal">
        <div className="thumbs">{VIEWS.map(([vw, vi, n], i) => <button key={n} className={`thumb ${view === i && !v360 ? 'on' : ''}`} aria-label={n} onClick={() => { setView(i); setV360(false) }}><Art palette={pal} motif={p.motif} view={vw} variant={vi} label="" /></button>)}</div>
        <div className="stage">
          {v360 && man ? <Viewer360 manifest={man} colourKey={keyOf(colour)} onExit={() => setV360(false)} /> : <Art key={view + colour} palette={pal} motif={p.motif} view={VIEWS[view][0]} variant={VIEWS[view][1]} label={`${p.title} in ${colour}, ${VIEWS[view][2]} view — sample illustration`} />}
          {!v360 && man && man.colours.includes(keyOf(colour)) && <div className="stage-ctl"><button className="pill" onClick={() => setV360(true)}><Rotate3d size={16} /> 360° view</button></div>}
        </div>
      </div>
      <div className="pdp-info">
        <div><span className="label" style={{ color: 'var(--taupe)' }}>{p.bestseller ? 'Sample bestseller' : p.isNew ? 'New' : 'Bouquet'} · {p.sku}</span></div>
        <h1>{p.title}</h1><p style={{ color: '#5b4d47', maxWidth: '48ch' }}>{p.desc}</p>
        <div className="price" style={{ fontSize: 22 }}>{inr(p.price)}{p.mrp > p.price && <><s style={{ fontSize: 16 }}>{inr(p.mrp)}</s><span className="tag" style={{ position: 'static', background: 'var(--blush)' }}>{off}% off</span></>}</div>
        <small style={{ color: 'var(--taupe)', marginTop: -12 }}>Sample product and price — demonstration content.</small>
        <div><div className="opt-h"><span>Colour: <b>{colour}</b></span></div><div className="chips">{p.variants.map(v => <button key={v.colour} className={`chip dot ${v.colour === colour ? 'on' : ''}`} aria-label={v.colour} aria-pressed={v.colour === colour} onClick={() => { setColour(v.colour); setSize(null) }}><i style={{ background: COLOURS[v.colour] }} /></button>)}</div></div>
        <div id="sizes"><div className="opt-h"><span>Size: <b>{size || 'Select'}</b></span><Link to="/page/size-guide" style={{ display: 'flex', gap: 6, alignItems: 'center', textDecoration: 'underline' }}><Ruler size={14} />Size guide</Link></div>
          <div className="sz">{SIZES.map(z => <button key={z} className={`chip ${size === z ? 'on' : ''}`} aria-pressed={size === z} disabled={vr.sizes[z] < 1} onClick={() => { setSize(z); setQty(1) }}>{z}</button>)}</div>
          <div className={`stock ${st === 0 ? 'out' : st > 0 && st <= 3 ? 'low' : ''}`} style={{ marginTop: 12, minHeight: 14 }} role="status">{st == null ? '' : st === 0 ? 'Out of stock' : st <= 3 ? `Only ${st} left in this size (sample stock)` : 'In stock'}</div></div>
        <div className="buy"><div className="qty"><button aria-label="Decrease quantity" onClick={() => setQty(q => Math.max(1, q - 1))}><Minus size={15} /></button><span aria-live="polite">{qty}</span><button aria-label="Increase quantity" onClick={() => setQty(q => Math.min(st || 1, q + 1))}><Plus size={15} /></button></div>
          <Btn onClick={add} disabled={size && st === 0} arrow={false}><ShoppingBag size={16} />{addLabel}</Btn>
          <button className="btn btn-outline" style={{ padding: 0, width: 52 }} aria-pressed={wished} aria-label={wished ? 'Remove from wishlist' : 'Add to wishlist'} onClick={() => s.toggleWish(p.id)}><Heart size={18} fill={wished ? 'currentColor' : 'none'} /></button></div>
        <div><div className="pin"><input inputMode="numeric" maxLength={6} aria-label="Delivery pincode" placeholder="Check delivery — enter pincode" value={pin} onChange={e => setPin(e.target.value.replace(/\D/g, ''))} onKeyDown={e => e.key === 'Enter' && checkPin()} /><button onClick={checkPin}>Check</button></div>{pinMsg && <small role="status" style={{ display: 'block', marginTop: 8 }}>{pinMsg}</small>}</div>
        <div className="perks"><div><Truck size={17} />Free shipping above ₹4,999</div><div><RotateCcw size={17} />Easy 7-day returns*</div><div><ShieldCheck size={17} />Secure payments*</div><div><Sparkles size={17} />Authentic handwork*</div></div>
        <div><details open><summary>Product details<ChevronDown size={16} /></summary><p>{p.desc}</p></details><details><summary>Fabric &amp; care<ChevronDown size={16} /></summary><p>{p.fabric} {p.care}</p></details><details><summary>Fit &amp; sizing<ChevronDown size={16} /></summary><p>True to size. See the size guide for measurements. Sample copy.</p></details><details><summary>Shipping &amp; returns<ChevronDown size={16} /></summary><p>Sample policy text: dispatch in 2–3 business days; returns accepted within 7 days of delivery on unworn items. *Pending owner confirmation.</p></details></div>
      </div>
    </div>
    <section style={{ paddingBottom: 96 }}><h2 className="h-m" style={{ marginBottom: 32 }}>Complete the <em>look</em></h2><div className="grid">{related.map((r, i) => <ProductCard key={r.id} p={r} i={i} />)}</div></section>
    <div className="sticky-buy"><div style={{ flex: 1.2, display: 'grid', alignContent: 'center' }}><b style={{ fontWeight: 500 }}>{inr(p.price)}</b><small style={{ color: 'var(--taupe)' }}>{size ? `${colour} · ${size}` : 'Select a size'}</small></div><Btn onClick={add} disabled={size && st === 0} arrow={false}>{addLabel}</Btn></div>
  </div>)
}
