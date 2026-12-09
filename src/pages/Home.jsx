import React, { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import Art from '../components/Art.jsx'
import { Btn, TLink, Rv, Mask, ProductCard } from '../components/ui.jsx'
import { Newsletter } from '../components/Footer.jsx'
import { useStore } from '../store.jsx'

function HeroMedia() {
  // Muted looping campaign film over the hero photo (which stays as the poster/fallback).
  // Skipped for reduced-motion, data-saver and failed loads; paused when off-screen; mobile gets a smaller portrait cut.
  const [ok, setOk] = useState(false); const [ready, setReady] = useState(false); const [small, setSmall] = useState(false); const v = useRef()
  useEffect(() => {
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches; const save = navigator.connection?.saveData
    setSmall(innerWidth < 820)
    if (reduce || save) return
    const go = () => setTimeout(() => ('requestIdleCallback' in window ? window.requestIdleCallback(() => setOk(true)) : setOk(true)), 1200) // keep the hero photo (LCP) uncontended
    if (document.readyState === 'complete') go(); else addEventListener('load', go, { once: true })
  }, [])
  useEffect(() => { const el = v.current; if (!el) return; const io = new IntersectionObserver(([e]) => e.isIntersecting ? el.play().catch(() => {}) : el.pause()); io.observe(el); return () => io.disconnect() }, [ok])
  return <div className="hero-media"><Art photo="hero-back-lehenga" palette="none" eager sizes="(max-width:820px) 100vw, 66vw" pos="50% 40%" label="Embroidered lehenga with sheer dupatta, photographed from behind and cropped below the neck" />
    {ok && <video ref={v} className={`hero-vid ${ready ? 'on' : ''} ${small ? 'portrait' : ''}`} key={small ? 'm' : 'd'} muted loop playsInline autoPlay preload="metadata" aria-hidden="true" tabIndex={-1}
      poster={small ? '/videos/bouquet-campaign-poster-mobile.webp' : '/videos/bouquet-campaign-poster.webp'} onCanPlay={() => setReady(true)} onError={() => setOk(false)}>
      {small ? <source src="/videos/bouquet-hero-loop-mobile.mp4" type="video/mp4" /> : <><source src="/videos/bouquet-hero-loop.webm" type="video/webm" /><source src="/videos/bouquet-hero-loop.mp4" type="video/mp4" /></>}
    </video>}</div>
}

const CAT = [['lehengas', 'Lehengas', 'wine', 'lehenga', 'c1'], ['sarees', 'Sarees', 'champagne', 'saree', 'c2'], ['suit-sets', 'Suit Sets', 'olive', 'suit', 'c3'], ['kurtas', 'Kurtas', 'blush', 'suit', 'c4'], ['co-ord-sets', 'Co-ord Sets', 'ivory', 'coord', 'c5'], ['bridal', 'Bridal', 'emerald', 'lehenga', 'c6']]
const DETAILS = [['Zardozi', 'wine', 'd1', 'macro'], ['Sequin', 'champagne', 'd2', 'macro'], ['Draping', 'blush', 'd3', 'front', 'saree'], ['Blouse back', 'emerald', 'd4', 'back', 'lehenga'], ['Handwork', 'ivory', 'd5', 'macro'], ['Thread', 'olive', 'd6', 'macro']]

export default function Home() {
  const s = useStore(); const [tab, setTab] = useState('all')
  const news = s.visible.filter(p => p.isNew && (tab === 'all' || p.category === tab)).slice(0, 8)
  const best = s.visible.filter(p => p.bestseller).slice(0, 4)
  return (<div className="pt">
    <section className="hero" aria-label="Campaign">
      <HeroMedia />
      <div className="hero-copy">
        <span className="label">The Festive Edit — Sample campaign</span>
        <h1 className="h-xl"><span><i>THE ART OF</i></span><span><i>BEING ADORNED.</i></span></h1>
        <p>Contemporary silhouettes. Timeless Indian craftsmanship.</p>
        <div className="hero-cta"><Btn to="/collections/festive" kind="light">Discover the collection</Btn><TLink to="/collections/new-in"><span style={{ color: 'var(--ivory)' }}>Explore the edit</span></TLink></div>
      </div>
      <div className="hero-idx"><span>01</span><i /><span>03</span></div>
      <span className="hero-note">Sample film from licensed Pexels stills</span>
    </section>

    <section className="sec wrap">
      <Rv className="sec-head"><div><span className="label">Shop by category</span><h2 className="h-l">The <em>wardrobe</em>,<br />edited.</h2></div><TLink to="/collections/new-in">View all</TLink></Rv>
      <div className="cats">{CAT.map(([slug, n, pal, m, c], i) => <Link key={slug} to={`/collections/${slug}`} className={`cat ${c}`}><Art palette={pal} motif={m} variant={i} label="" /><span className="cat-t"><span className="serif">{n}</span><span className="tlink" style={{ color: 'var(--ivory)', paddingBottom: 0, background: 'none' }}>Shop</span></span></Link>)}</div>
    </section>

    <section className="sec wrap" style={{ paddingTop: 0 }}>
      <Rv className="sec-head"><div><span className="label">New arrivals</span><h2 className="h-l">Fresh <em>silhouettes</em></h2></div>
        <div className="chips" role="tablist">{[['all', 'All'], ['lehengas', 'Lehengas'], ['sarees', 'Sarees'], ['suit-sets', 'Suit Sets'], ['co-ord-sets', 'Co-ord']].map(([k, n]) => <button key={k} role="tab" aria-selected={tab === k} className={`chip ${tab === k ? 'on' : ''}`} onClick={() => setTab(k)}>{n}</button>)}</div></Rv>
      {news.length ? <div className="grid">{news.map((p, i) => <ProductCard key={p.id} p={p} i={i} />)}</div> : <div className="empty"><span className="serif">No new arrivals in this category yet</span></div>}
    </section>

    <section className="edit" aria-label="Editorial campaign">
      <Mask><Art palette="wine" motif="lehenga" view="macro" variant={1} label="Macro zardozi embroidery on burgundy velvet" /></Mask>
      <div className="edit-copy"><span className="label">The Zardozi Revival</span><h2 className="h-l">AN ODE TO<br /><em>CRAFTSMANSHIP.</em></h2><p>Dense metallic thread, set stitch by stitch. Sample editorial copy — to be replaced with approved brand text.</p><div><Btn to="/collections/lehengas" kind="light">Explore the collection</Btn></div></div>
    </section>

    <section className="sec wrap">
      <Rv className="sec-head"><div><span className="label">Best sellers</span><h2 className="h-l">Most <em>loved</em></h2><span className="sample">Sample selection — not real sales data</span></div><TLink to="/collections/new-in">Shop all</TLink></Rv>
      <div className="grid">{best.map((p, i) => <ProductCard key={p.id} p={p} i={i} />)}</div>
    </section>

    <section className="sec wrap" style={{ paddingTop: 0 }}>
      <Rv className="sec-head"><div><span className="label">The art of detail</span><h2 className="h-l">Made to be <em>looked at</em> closely</h2></div></Rv>
      <div className="detail-row">{DETAILS.map(([n, pal, c, view, m], i) => <Mask key={n} className={`dt ${c}`}><Art palette={pal} motif={m || 'lehenga'} view={view} variant={i} label={n} /><figcaption>{n}</figcaption></Mask>)}</div>
    </section>

    <section className="sec wrap story">
      <Mask><div className="inner" style={{ aspectRatio: '4/5' }}><Art palette="blush" motif="saree" variant={2} label="Draped saree in blush tulle" /></div></Mask>
      <Rv><span className="label">Our story</span><h2 className="h-l" style={{ marginTop: 18 }}>Dressed for the <em>occasion</em></h2>
        <p>Bouquet is an ethnic-wear label for festive evenings, weddings and the days in between. Garments are designed to be admired up close, from the shoulder line to the last stitch of the border.</p>
        <span className="sample">Sample brand story — pending owner approval. No manufacturing or sourcing claims are made.</span><div style={{ marginTop: 28 }}><TLink to="/page/about">Read our story</TLink></div></Rv>
    </section>

    <section className="sec wrap" style={{ paddingTop: 0 }}>
      <Rv className="sec-head"><div><span className="label">Social</span><h2 className="h-m">@your.instagram <em>(placeholder)</em></h2></div></Rv>
      <div className="social">{[['wine', 'lehenga'], ['champagne', 'saree'], ['olive', 'suit'], ['blush', 'saree'], ['emerald', 'lehenga'], ['ivory', 'coord']].map(([p, m], i) => <a key={i} href="#social" onClick={e => e.preventDefault()} aria-label="Social gallery placeholder"><Art palette={p} motif={m} view={i % 2 ? 'macro' : 'front'} variant={i} label="" /></a>)}</div>
    </section>
    <Newsletter />
  </div>)
}
