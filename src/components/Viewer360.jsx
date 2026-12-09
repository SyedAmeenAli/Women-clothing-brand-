import React, { useEffect, useRef, useState, useCallback } from 'react'
import { RotateCcw, ChevronLeft, ChevronRight, X, Play, Pause, Maximize2 } from 'lucide-react'

// Image-sequence 360° viewer driven by a media manifest. Never fabricates a 360 from a single photo.
export default function Viewer360({ manifest, colourKey, onExit }) {
  const N = manifest.frames; const url = n => `/${manifest.pattern.replace('{colour}', colourKey).replace('{n}', String(((n % N) + N) % N + 1).padStart(3, '0'))}`
  const [f, setF] = useState(0); const [auto, setAuto] = useState(false); const [full, setFull] = useState(false); const [hint, setHint] = useState(true)
  const root = useRef(); const drag = useRef(null); const raf = useRef(); const target = useRef(0); const loaded = useRef(new Set())
  const reduce = typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches
  const preload = useCallback(c => { for (const d of [0, 1, -1, 2, -2, 3, -3]) { const n = ((c + d) % N + N) % N; if (!loaded.current.has(n)) { loaded.current.add(n); const i = new Image(); i.src = url(n) } } }, [N, colourKey])
  useEffect(() => { loaded.current.clear(); preload(f) }, [colourKey])
  const set = n => { target.current = n; if (!raf.current) raf.current = requestAnimationFrame(() => { raf.current = 0; const v = ((Math.round(target.current) % N) + N) % N; setF(v); preload(v) }) }
  useEffect(() => () => cancelAnimationFrame(raf.current), [])
  // auto rotate: slow, stops on interaction, off-screen, or reduced motion
  useEffect(() => {
    if (!auto || reduce) return; let vis = true; const io = new IntersectionObserver(([e]) => { vis = e.isIntersecting }); io.observe(root.current)
    const id = setInterval(() => { if (vis) setF(x => { const v = (x + 1) % N; preload(v); return v }) }, 140); return () => { clearInterval(id); io.disconnect() }
  }, [auto, N])
  const down = e => { setAuto(false); setHint(false); drag.current = { x: e.clientX, f }; e.currentTarget.setPointerCapture(e.pointerId) }
  const move = e => { if (!drag.current) return; const w = root.current.clientWidth; set(drag.current.f - ((e.clientX - drag.current.x) / w) * N * 1.2) }
  const up = () => { drag.current = null }
  const step = d => { setAuto(false); setHint(false); const v = (((f + d) % N) + N) % N; target.current = v; setF(v); preload(v) }
  useEffect(() => { document.body.classList.toggle('lock', full); return () => document.body.classList.remove('lock') }, [full])
  return (
    <div ref={root} className={`v360 ${full ? 'full' : ''}`} role="group" aria-label="360 degree garment viewer" tabIndex={0}
      onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} onKeyDown={e => { if (e.key === 'ArrowLeft') step(-1); if (e.key === 'ArrowRight') step(1) }}>
      <img src={url(f)} alt={`Garment, rotation frame ${f + 1} of ${N}`} draggable="false" />
      {hint && <span className="v360-hint">Drag to rotate</span>}
      <span className="pill" style={{ position: 'absolute', top: 12, right: 12, zIndex: 5 }}>360°{manifest.sample && ' · sample'}</span>
      <div className="v360-bar" onPointerDown={e => e.stopPropagation()}>
        <div style={{ display: 'flex', gap: 6 }}>
          <button className="pill" aria-label="Rotate left" onClick={() => step(-2)}><ChevronLeft size={16} /></button>
          <button className="pill" aria-label="Rotate right" onClick={() => step(2)}><ChevronRight size={16} /></button>
          {!reduce && <button className="pill" aria-pressed={auto} onClick={() => setAuto(a => !a)}>{auto ? <Pause size={14} /> : <Play size={14} />} Auto</button>}
          <button className="pill" aria-label="Reset to front" onClick={() => { setAuto(false); set(0) }}><RotateCcw size={14} /></button>
        </div>
        <div style={{ display: 'flex', gap: 6 }}>
          <button className="pill" aria-label={full ? 'Exit fullscreen' : 'Fullscreen'} onClick={() => setFull(x => !x)}><Maximize2 size={14} /></button>
          <button className="pill" onClick={onExit}><X size={14} /> Exit</button>
        </div>
      </div>
    </div>)
}
