import React, { useEffect, useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { SlidersHorizontal, X } from 'lucide-react'
import Art from '../components/Art.jsx'
import { ProductCard, Btn } from '../components/ui.jsx'
import { useStore, totalStock, inr } from '../store.jsx'
import { CATEGORIES, COLOURS, SIZES } from '../data/seed.js'

const toggle = (arr, v) => arr.includes(v) ? arr.filter(x => x !== v) : [...arr, v]
export default function Collection({ wishlist }) {
  const { slug } = useParams(); const s = useStore()
  const cat = CATEGORIES.find(c => c.slug === slug) || { slug, name: wishlist ? 'Wishlist' : 'All Products', blurb: wishlist ? 'Pieces you have saved.' : '', motif: 'saree', palette: 'blush' }
  const base = useMemo(() => s.visible.filter(p => wishlist ? s.wishlist.includes(p.id) : (!slug || p.category === slug || p.collections.includes(slug) || (slug === 'new-in' && p.isNew))), [s.visible, slug, wishlist, s.wishlist])
  const [sort, setSort] = useState('new'); const [sizes, setSizes] = useState([]); const [cols, setCols] = useState([]); const [avail, setAvail] = useState(false); const [maxP, setMaxP] = useState(0); const [panel, setPanel] = useState(false)
  const top = Math.max(0, ...base.map(p => p.price)); const cap = maxP || top
  const list = useMemo(() => {
    let l = base.filter(p => p.price <= cap && (!avail || totalStock(p) > 0)
      && (!cols.length || p.variants.some(v => cols.includes(v.colour)))
      && (!sizes.length || p.variants.some(v => (!cols.length || cols.includes(v.colour)) && sizes.some(z => v.sizes[z] > 0))))
    if (sort === 'lo') l = [...l].sort((a, b) => a.price - b.price); if (sort === 'hi') l = [...l].sort((a, b) => b.price - a.price)
    if (sort === 'new') l = [...l].sort((a, b) => (b.isNew - a.isNew)); return l
  }, [base, cap, avail, cols, sizes, sort])
  const allCols = [...new Set(base.flatMap(p => p.variants.map(v => v.colour)))]
  useEffect(() => { // mobile filter sheet: lock page scroll, close on Escape
    if (!panel) return; const k = e => e.key === 'Escape' && setPanel(false)
    document.body.classList.add('lock'); window.addEventListener('keydown', k)
    return () => { document.body.classList.remove('lock'); window.removeEventListener('keydown', k) }
  }, [panel])
  const clear = () => { setSizes([]); setCols([]); setAvail(false); setMaxP(0) }
  const active = sizes.length + cols.length + (avail ? 1 : 0) + (maxP && maxP < top ? 1 : 0)
  return (<div className="pt">
    {!wishlist && <section className="c-hero"><div><span className="crumbs"><Link to="/">Home</Link> / {cat.name}</span><h1 className="h-l">{cat.name}</h1><p>{cat.blurb}</p></div><Art palette={cat.palette} motif={cat.motif} variant={1} label="" /></section>}
    {wishlist && <div className="wrap" style={{ paddingTop: 48 }}><h1 className="h-l">Wishlist</h1></div>}
    <div className="wrap">
      <div className="bar"><span>{list.length} product{list.length === 1 ? '' : 's'}</span>
        <div style={{ display: 'flex', gap: 10 }}><button className="btn btn-outline fbtn" style={{ minHeight: 44, padding: '0 16px' }} onClick={() => setPanel(true)}><SlidersHorizontal size={15} />Filter{active ? ` (${active})` : ''}</button>
          <label><span className="skip">Sort by</span><select value={sort} onChange={e => setSort(e.target.value)}><option value="new">Newest</option><option value="lo">Price: low to high</option><option value="hi">Price: high to low</option></select></label></div></div>
      <div className="shop">
        <div className={`scrim ${panel ? 'on' : ''}`} onClick={() => setPanel(false)} style={{ display: panel ? 'block' : undefined }} />
        <aside className={`flt ${panel ? 'on' : ''}`} aria-label="Filters">
          <div className="fhead"><p className="serif" style={{ fontSize: 26 }}>Filters</p><button aria-label="Close filters" onClick={() => setPanel(false)} className="ib"><X /></button></div>
          <section><h2>Size</h2><div className="chips">{SIZES.map(z => <button key={z} className={`chip ${sizes.includes(z) ? 'on' : ''}`} aria-pressed={sizes.includes(z)} onClick={() => setSizes(toggle(sizes, z))}>{z}</button>)}</div></section>
          <section><h2>Colour</h2><div className="chips">{allCols.map(c => <button key={c} title={c} aria-label={c} aria-pressed={cols.includes(c)} className={`chip dot ${cols.includes(c) ? 'on' : ''}`} onClick={() => setCols(toggle(cols, c))}><i style={{ background: COLOURS[c] }} /></button>)}</div></section>
          <section><h2>Max price: {inr(cap)}</h2><input type="range" aria-label="Maximum price" min={Math.min(...base.map(p => p.price), 0)} max={top} step={500} value={cap} onChange={e => setMaxP(+e.target.value)} style={{ width: '100%', accentColor: 'var(--oxblood)' }} /></section>
          <section><h2>Availability</h2><label style={{ display: 'flex', gap: 10, alignItems: 'center', minHeight: 44 }}><input type="checkbox" checked={avail} onChange={e => setAvail(e.target.checked)} style={{ accentColor: 'var(--oxblood)', width: 18, height: 18 }} />In stock only</label></section>
          <div style={{ display: 'flex', gap: 10 }}><button className="btn btn-outline" style={{ flex: 1 }} onClick={clear}>Clear</button><button className="btn btn-primary fbtn" style={{ flex: 1 }} onClick={() => setPanel(false)}>Show {list.length}</button></div>
        </aside>
        <div>{list.length ? <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fill,minmax(min(100%,220px),1fr))' }}>{list.map((p, i) => <ProductCard key={p.id} p={p} i={i} />)}</div>
          : <div className="empty"><span className="serif">{wishlist ? 'No saved pieces yet' : 'No pieces match these filters'}</span><p style={{ marginBottom: 20 }}>{wishlist ? 'Tap the heart on anything you love.' : 'Try removing a filter.'}</p>{wishlist ? <Btn to="/collections/new-in">Shop New In</Btn> : <button className="btn btn-outline" onClick={clear}>Clear filters</button>}</div>}</div>
      </div>
    </div>
    <div style={{ height: 80 }} />
  </div>)
}
