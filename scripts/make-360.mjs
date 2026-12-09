// Generates SAMPLE 360° frames (illustrated, procedural) so the viewer can be demonstrated.
// Replace /public/assets/products/<slug>/360/ with real photography + update manifest.json for production.
import fs from 'node:fs'
const slug = 'zardozi-velvet-lehenga', N = 36
const dir = `public/assets/products/${slug}/360`; fs.mkdirSync(dir, { recursive: true })
const col = { 'wine-maroon': ['#9A4655', '#6A2230', '#43171D'], 'emerald-green': ['#4A7F68', '#2C5A47', '#1B3A2E'], 'ivory-gold': ['#FBF6EA', '#E6DAC4', '#C9B590'] }
for (const [name, [hi, mid, base]] of Object.entries(col)) {
  const d = `public/assets/products/${slug}/360/${name}`; fs.mkdirSync(d, { recursive: true })
  for (let i = 0; i < N; i++) {
    const a = (i / N) * Math.PI * 2, c = Math.cos(a), s = Math.sin(a)
    const sw = 70 + 30 * Math.abs(c), hw = 190 + 60 * Math.abs(c)   // shoulder & hem half-widths shrink side-on
    const dots = Array.from({ length: 14 }, (_, k) => { const t = k / 14 * Math.PI * 2 + a; const x = 200 + Math.sin(t) * hw * .92; const y = 470 - (k % 5) * 10; return Math.cos(t) > -0.15 ? `<circle cx="${x.toFixed(1)}" cy="${y}" r="3.2" fill="#E0BB82" opacity="${(0.5 + 0.5 * Math.cos(t)).toFixed(2)}"/>` : '' }).join('')
    const front = c > 0
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 500"><defs><linearGradient id="g" x1="0" x2="1"><stop offset="0" stop-color="${hi}"/><stop offset=".5" stop-color="${mid}"/><stop offset="1" stop-color="${base}"/></linearGradient><linearGradient id="b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E9D9C6"/><stop offset="1" stop-color="#CDB99B"/></linearGradient></defs>
<rect width="400" height="500" fill="url(#b)"/><ellipse cx="200" cy="486" rx="${hw * .9}" ry="10" fill="#000" opacity=".12"/>
<path d="M${200 - sw} -10 L${200 + sw} -10 L${200 + sw * .7} 130 L${200 + hw} 486 Q200 ${498 + 6 * Math.abs(s)} ${200 - hw} 486 L${200 - sw * .7} 130Z" fill="url(#g)"/>
<path d="M${200 - sw * .7} 130 L${200 + sw * .7} 130" stroke="#E0BB82" stroke-width="3" opacity=".8"/>
${front ? '' : '<path d="M200 -10 V130" stroke="#E0BB82" stroke-width="2" opacity=".5"/>'}${dots}
<text x="200" y="30" text-anchor="middle" font-family="sans-serif" font-size="9" fill="#fff" opacity=".6">SAMPLE FRAME ${i + 1}/${N}</text></svg>`
    fs.writeFileSync(`${d}/frame-${String(i + 1).padStart(3, '0')}.svg`, svg)
  }
}
fs.writeFileSync(`public/assets/products/${slug}/360/manifest.json`, JSON.stringify({ sample: true, frames: N, pattern: 'assets/products/zardozi-velvet-lehenga/360/{colour}/frame-{n}.svg', colours: Object.keys(col) }, null, 2))
console.log('done')
