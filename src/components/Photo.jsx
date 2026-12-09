import React from 'react'
import M from '../data/photos.json'
// Licensed photography (see public/assets/image-credits.md). All crops exclude faces.
// Photo selection is palette-aware so the colour shown matches the sample colourway where a matching photo exists.
const F = { // front/back candidates per motif+palette (natural colours, no grading)
  lehenga: { wine: ['lehenga-hanging', 'lehenga-red-walk', 'lehenga-back-view'], emerald: ['lehenga-green-birds'], champagne: ['lehenga-ivory-back', 'lehenga-white-twirl', 'lehenga-ivory-balcony', 'lehenga-skirt-champagne'], ivory: ['lehenga-white-twirl', 'lehenga-ivory-balcony', 'lehenga-ivory-back'], blush: ['lehenga-ivory-balcony', 'lehenga-white-twirl'] },
  saree: { wine: ['saree-red-back'], emerald: ['saree-green-back', 'blouse-lace-green'], olive: ['saree-green-back', 'blouse-lace-green'], champagne: ['tulle-twirl', 'saree-kerala-gold'], ivory: ['saree-kerala-gold', 'tulle-twirl'], blush: ['saree-pink-drape', 'tulle-twirl'] },
  suit: { olive: ['suit-pistachio'], lilac: ['suit-lilac-back'], blush: ['suit-pink-chikankari'], ivory: ['suit-cream-embroidered'], champagne: ['suit-cream-embroidered'] },
  coord: { ivory: ['lehenga-white-twirl', 'suit-cream-embroidered'], champagne: ['lehenga-white-twirl', 'lehenga-ivory-balcony'], blush: ['suit-pink-chikankari', 'lehenga-ivory-balcony'] },
}
const FALLBACK = { lehenga: ['lehenga-hanging', 'lehenga-back-view'], saree: ['saree-pink-drape'], suit: ['suit-pink-chikankari', 'suit-cream-embroidered'], coord: ['lehenga-white-twirl', 'suit-cream-embroidered'] }
const MACRO = { wine: ['detail-tassels', 'detail-red-border', 'detail-elephant'], emerald: ['detail-bangles-arm', 'detail-pearls-black'], olive: ['detail-bangles-arm', 'detail-swirl-cream'], champagne: ['detail-swirl-cream', 'detail-feet-ivory', 'detail-pearls-black'], ivory: ['detail-swirl-cream', 'detail-feet-ivory'], blush: ['detail-bangles-marigold', 'detail-hem-orange', 'detail-feet-ivory'], lilac: ['detail-feet-ivory', 'detail-swirl-cream'] }
// Fallback colour grading when no photo matches the colourway (SAMPLE content).
const GRADE = {
  wine: 'hue-rotate(-18deg) saturate(1.5) brightness(.62) contrast(1.1)', emerald: 'hue-rotate(125deg) saturate(.75) brightness(.78)',
  champagne: 'saturate(.45) sepia(.35) brightness(1.08)', blush: 'saturate(.55) sepia(.2) brightness(1.1) hue-rotate(-8deg)',
  ivory: 'saturate(.35) sepia(.3) brightness(1.1)', olive: 'hue-rotate(75deg) saturate(.45) brightness(.9)', lilac: 'hue-rotate(-75deg) saturate(.55) brightness(1.05)',
}
export const pickPhoto = (motif, view, variant = 0, palette = 'none') => {
  const m = F[motif] ? motif : 'lehenga'
  if (view === 'detail' || view === 'macro') { const l = MACRO[palette] || MACRO.champagne; return { name: l[variant % l.length], graded: false } }
  let list = F[m][palette]; const matched = !!list; if (!list) list = FALLBACK[m]
  const name = view === 'back' ? list[(variant + 1) % list.length] : list[variant % list.length]
  return { name, graded: !matched && palette !== 'none' }
}
export default function Photo({ name, graded = false, palette = 'none', className = '', label = '', eager = false, sizes = '(max-width:820px) 50vw, 33vw', pos = 'center' }) {
  const m = M[name]; if (!m) return null
  const src = (w, e = 'webp') => `/assets/images/${m.dir}/${name}-${w}.${e}`
  const set = e => m.ws.map(w => `${src(w, e)} ${w}w`).join(', ')
  const maxW = m.ws[m.ws.length - 1]
  return <picture>{m.avif && <source type="image/avif" srcSet={set('avif')} sizes={sizes} />}
    <img className={`art ph ${className}`} src={src(m.ws[Math.min(2, m.ws.length - 1)])} srcSet={set('webp')} sizes={sizes}
    width={maxW} height={Math.round(maxW / m.ar)} alt={label} loading={eager ? 'eager' : 'lazy'} fetchpriority={eager ? 'high' : undefined} decoding="async"
    style={{ objectFit: 'cover', objectPosition: pos, filter: graded ? (GRADE[palette] || 'none') : 'none' }} /></picture>
}
