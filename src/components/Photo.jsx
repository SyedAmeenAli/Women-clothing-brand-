import React from 'react'
import M from '../data/photos.json'
// Licensed photography (see public/assets/image-credits.md). All crops exclude faces.
const L = {
  lehenga: { front: ['lehenga-hanging', 'lehenga-back-view', 'lehenga-skirt-champagne'], back: ['lehenga-back-view'], macro: ['detail-tassels', 'detail-hem-orange', 'detail-red-border'] },
  saree: { front: ['saree-pink-drape', 'veil-red-hand'], back: ['veil-red-hand'], macro: ['detail-swirl-cream', 'detail-hem-orange'] },
  suit: { front: ['cream-back-zardozi', 'veil-red-hand'], back: ['cream-back-zardozi'], macro: ['detail-swirl-cream', 'detail-pearls-black'] },
  coord: { front: ['cream-back-zardozi', 'saree-pink-drape'], back: ['cream-back-zardozi'], macro: ['detail-pearls-black', 'detail-swirl-cream'] },
}
// Colour grading per palette so one photo can stand in for several sample colourways (SAMPLE content).
const GRADE = {
  wine: 'hue-rotate(-14deg) saturate(.8) brightness(.8) contrast(1.05)', emerald: 'hue-rotate(125deg) saturate(.75) brightness(.78)',
  champagne: 'saturate(.45) sepia(.35) brightness(1.08)', blush: 'saturate(.55) sepia(.2) brightness(1.1) hue-rotate(-8deg)',
  ivory: 'saturate(.35) sepia(.3) brightness(1.1)', olive: 'hue-rotate(75deg) saturate(.45) brightness(.9)', lilac: 'hue-rotate(-75deg) saturate(.55) brightness(1.05)', none: 'none',
}
export const pickPhoto = (motif, view, variant) => {
  const v = view === 'detail' ? 'macro' : view; const list = (L[motif] || L.lehenga)[v] || L[motif]?.front || L.lehenga.front
  return list[variant % list.length]
}
export default function Photo({ name, palette = 'none', className = '', label = '', eager = false, sizes = '(max-width:820px) 50vw, 33vw', pos = 'center' }) {
  const m = M[name]; if (!m) return null
  const src = w => `/assets/images/${m.dir}/${name}-${w}.webp`
  const maxW = m.ws[m.ws.length - 1]
  return <img className={`art ph ${className}`} src={src(m.ws[Math.min(1, m.ws.length - 1)])} srcSet={m.ws.map(w => `${src(w)} ${w}w`).join(', ')} sizes={sizes}
    width={maxW} height={Math.round(maxW / m.ar)} alt={label} loading={eager ? 'eager' : 'lazy'} fetchpriority={eager ? 'high' : undefined} decoding="async"
    style={{ objectFit: 'cover', objectPosition: pos, filter: GRADE[palette] || 'none' }} />
}
