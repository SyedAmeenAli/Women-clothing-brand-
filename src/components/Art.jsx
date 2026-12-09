import React, { useId } from 'react'
import Photo, { pickPhoto } from './Photo.jsx'
// Original, procedurally generated editorial artwork (no faces, no third-party imagery).
const PAL = {
  wine: { base: '#43171D', mid: '#6A2230', hi: '#9A4655', bg1: '#2A1512', bg2: '#8B5A3E', thread: '#E0BB82' },
  emerald: { base: '#1B3A2E', mid: '#2C5A47', hi: '#4A7F68', bg1: '#1E1814', bg2: '#7B5C3C', thread: '#E0BB82' },
  champagne: { base: '#CDB99B', mid: '#E2D3BA', hi: '#F3E9D6', bg1: '#6E4F3A', bg2: '#C79C75', thread: '#FFF6E2' },
  blush: { base: '#D9B2AA', mid: '#E8CBC4', hi: '#F6E3DD', bg1: '#6A4A44', bg2: '#C69A8C', thread: '#FFF3E2' },
  ivory: { base: '#E6DAC4', mid: '#F1E8D6', hi: '#FBF6EA', bg1: '#5A4636', bg2: '#C9A987', thread: '#B08F5A' },
  olive: { base: '#6C6B58', mid: '#8A8873', hi: '#A9A692', bg1: '#2A2822', bg2: '#8A7656', thread: '#E6D2A0' },
  lilac: { base: '#9E8AAB', mid: '#B9A3C2', hi: '#D6C6DD', bg1: '#3A2E40', bg2: '#A98B8B', thread: '#F2E3C6' },
}
export const palFor = (name, colour) => {
  const m = { 'Wine Maroon': 'wine', 'Emerald Green': 'emerald', 'Ivory Gold': 'ivory', 'Dusty Blush': 'blush', Champagne: 'champagne', 'Muted Olive': 'olive', Lilac: 'lilac', Rose: 'blush' }
  return colour ? (m[colour] || name) : name
}
const SKIN = ['#C28E6A', '#A97550']

export default function Art({ palette = 'wine', motif = 'lehenga', view = 'front', variant = 0, label, className = '', rot, photo, eager, sizes, pos, svg }) {
  if (!svg) { const pk = photo ? { name: photo, graded: false } : pickPhoto(motif, view, variant, palette); return <Photo name={pk.name} graded={pk.graded} palette={palette} className={className} label={label || ''} eager={eager} sizes={sizes} pos={pos} /> }
  const id = useId().replace(/:/g, '')
  const c = PAL[palette] || PAL.wine
  const sh = (variant % 3) * 14 - 14
  const flower = `
    <circle cx="14" cy="14" r="2.2" fill="${c.thread}" />
    <g fill="${c.thread}" opacity=".85">${[0, 72, 144, 216, 288].map(a => `<ellipse cx="14" cy="7.5" rx="1.8" ry="3.4" transform="rotate(${a} 14 14)"/>`).join('')}</g>
    <circle cx="0" cy="0" r="1.1" fill="${c.thread}" opacity=".8"/><circle cx="28" cy="28" r="1.1" fill="${c.thread}" opacity=".8"/>`
  const detail = view === 'detail' || view === 'macro'
  const scale = view === 'macro' ? 2.6 : 1
  return (
    <svg className={`art ${className}`} viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" role="img" aria-label={label || 'Editorial garment illustration, no face shown'}>
      <defs>
        <radialGradient id={`l${id}`} cx={variant % 2 ? '25%' : '75%'} cy="18%" r="80%"><stop offset="0" stopColor={c.bg2} /><stop offset="1" stopColor={c.bg1} /></radialGradient>
        <linearGradient id={`f${id}`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={c.hi} /><stop offset=".45" stopColor={c.mid} /><stop offset="1" stopColor={c.base} /></linearGradient>
        <linearGradient id={`d${id}`} x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor={c.hi} stopOpacity=".55" /><stop offset="1" stopColor={c.mid} stopOpacity=".12" /></linearGradient>
        <linearGradient id={`s${id}`} x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor={SKIN[0]} /><stop offset="1" stopColor={SKIN[1]} /></linearGradient>
        <pattern id={`p${id}`} width="28" height="28" patternUnits="userSpaceOnUse" patternTransform={`scale(${scale}) rotate(${variant * 7})`} dangerouslySetInnerHTML={{ __html: flower }} />
        <linearGradient id={`sh${id}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity=".5" /></linearGradient>
      </defs>
      <rect width="400" height="500" fill={`url(#l${id})`} />
      {/* architectural arches in background */}
      <g opacity=".22" fill="none" stroke={c.bg2} strokeWidth="1.2">
        <path d="M-20 500V210a90 90 0 0 1 180 0V500" /><path d="M240 500V190a80 80 0 0 1 180 0V500" />
      </g>
      {detail ? (
        <g>
          <rect width="400" height="500" fill={`url(#f${id})`} />
          <rect width="400" height="500" fill={`url(#p${id})`} opacity=".95" />
          <path d={`M-20 ${300 + sh} C 120 ${220 + sh}, 260 ${420 + sh}, 420 ${330 + sh} V520 H-20Z`} fill={`url(#d${id})`} />
          <path d={`M-20 ${120 + sh} C 140 ${60 + sh}, 280 ${200 + sh}, 420 ${130 + sh}`} stroke={c.thread} strokeWidth="2" fill="none" opacity=".55" strokeDasharray="1 6" strokeLinecap="round" />
          <rect width="400" height="500" fill={`url(#sh${id})`} opacity=".35" />
        </g>
      ) : motif === 'saree' ? (
        <g transform={`translate(${sh} 0)`}>
          <Torso id={id} c={c} blouse back={view === 'back'} />
          <path d="M70 -10 C 40 150, 120 300, 90 520 L 330 520 C 330 380, 300 250, 330 130 C 300 80, 260 30, 210 -10Z" fill={`url(#f${id})`} opacity=".92" />
          <path d="M70 -10 C 40 150, 120 300, 90 520 L 330 520 C 330 380, 300 250, 330 130 C 300 80, 260 30, 210 -10Z" fill={`url(#p${id})`} opacity=".55" />
          <path d="M120 -10 C 200 120, 160 300, 250 520" stroke={c.hi} strokeWidth="14" fill="none" opacity=".25" />
          <path d="M300 130 C 360 260, 340 380, 360 520 L 420 520 L420 130Z" fill={c.base} opacity=".55" />
        </g>
      ) : motif === 'suit' ? (
        <g transform={`translate(${sh} 0)`}>
          <Torso id={id} c={c} sleeves />
          <path d="M96 -10 L 304 -10 L 330 240 L 340 520 L 60 520 L 70 240Z" fill={`url(#f${id})`} />
          <path d="M96 -10 L 304 -10 L 330 240 L 340 520 L 60 520 L 70 240Z" fill={`url(#p${id})`} opacity=".5" />
          <path d="M200 -10 V520" stroke={c.thread} strokeWidth="1" opacity=".6" />
          <path d="M-10 160 C 120 200, 280 120, 410 190 L 410 260 C 280 190, 120 280, -10 240Z" fill={`url(#d${id})`} />
        </g>
      ) : motif === 'coord' ? (
        <g transform={`translate(${sh} 0)`}>
          <Torso id={id} c={c} blouse />
          <path d="M82 20 L 150 -10 L 150 260 L 70 300Z M318 20 L 250 -10 L 250 260 L 330 300Z" fill={`url(#f${id})`} opacity=".95" />
          <path d="M150 215 L 250 215 L 330 520 L 70 520Z" fill={`url(#f${id})`} />
          <path d="M150 215 L 250 215 L 330 520 L 70 520Z" fill={`url(#p${id})`} opacity=".5" />
        </g>
      ) : (
        <g transform={`translate(${sh} 0)`}>
          {rot !== undefined && <g />}
          <Torso id={id} c={c} blouse back={view === 'back'} />
          <path d={`M150 190 C 120 330, 40 430, -10 520 L 410 520 C 360 430, 280 330, 250 190Z`} fill={`url(#f${id})`} />
          <path d={`M150 190 C 120 330, 40 430, -10 520 L 410 520 C 360 430, 280 330, 250 190Z`} fill={`url(#p${id})`} opacity=".6" />
          {[0, 1, 2, 3, 4].map(i => <path key={i} d={`M${200 + (i - 2) * 6} 200 C ${200 + (i - 2) * 40} 360, ${200 + (i - 2) * 110} 440, ${200 + (i - 2) * 170} 520`} stroke={c.base} strokeWidth="10" opacity=".28" fill="none" />)}
          <path d="M120 200 C 40 260, 30 380, 60 520 L 120 520 C 100 400, 150 300, 200 220Z" fill={c.hi} opacity=".22" />
          {/* sheer dupatta */}
          <path d="M120 -10 C 60 120, 140 220, 60 330 C 30 380, 40 460, 70 520 L 140 520 C 120 440, 140 380, 190 320 C 150 260, 140 120, 190 -10Z" fill={c.hi} opacity=".28" />
          <path d="M120 -10 C 60 120, 140 220, 60 330 C 30 380, 40 460, 70 520" fill="none" stroke={c.thread} strokeWidth="1.5" strokeDasharray="1 5" strokeLinecap="round" opacity=".8" />
        </g>
      )}
      <rect width="400" height="500" fill={`url(#sh${id})`} opacity=".35" />
    </svg>
  )
}

function Torso({ id, c, blouse, sleeves, back }) {
  return (
    <g>
      {/* shoulders + arms (skin) — cropped at the collarbone, no head */}
      <path d="M120 -10 C 90 20, 60 60, 52 130 C 46 190, 56 250, 76 300 L 100 296 C 92 240, 92 180, 116 120 L 150 -10Z" fill={`url(#s${id})`} opacity={sleeves ? 0 : 1} />
      <path d="M280 -10 C 310 20, 340 60, 348 130 C 354 190, 344 250, 324 300 L 300 296 C 308 240, 308 180, 284 120 L 250 -10Z" fill={`url(#s${id})`} opacity={sleeves ? 0 : 1} />
      <path d="M116 -10 L 284 -10 L 270 120 C 262 160, 252 200, 250 230 L 150 230 C 148 200, 138 160, 130 120Z" fill={`url(#s${id})`} />
      {/* blouse */}
      <path d={back ? 'M118 -10 L 282 -10 L 268 70 C 240 96, 160 96, 132 70Z' : 'M118 -10 L 282 -10 L 268 92 C 240 126, 160 126, 132 92Z'} fill={`url(#f${id})`} />
      <path d={back ? 'M118 -10 L 282 -10 L 268 70 C 240 96, 160 96, 132 70Z' : 'M118 -10 L 282 -10 L 268 92 C 240 126, 160 126, 132 92Z'} fill={`url(#p${id})`} opacity=".7" />
      {back && <path d="M200 -10 V 200" stroke="#6b4630" strokeWidth="2" opacity=".5" />}
    </g>
  )
}
