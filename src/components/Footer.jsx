import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { Logo } from './Header.jsx'
export function Newsletter() {
  const [ok, setOk] = useState(false); const [e, setE] = useState(''); const [bad, setBad] = useState(false)
  return (<section className="news sec"><div className="wrap">
    <span className="label">Join the list</span><h2 className="h-m" style={{ marginTop: 18 }}>Letters from <em>Bouquet</em></h2>
    <p style={{ marginTop: 12 }}>New edits, quiet previews and styling notes.</p>
    {ok ? <p role="status" style={{ marginTop: 28 }}>Thank you — you're on the list. <small>(Demo: nothing was sent.)</small></p> :
      <form onSubmit={ev => { ev.preventDefault(); /^\S+@\S+\.\S+$/.test(e) ? setOk(true) : setBad(true) }} noValidate>
        <input type="email" aria-label="Email address" placeholder="Your email address" value={e} onChange={x => { setE(x.target.value); setBad(false) }} aria-invalid={bad} /><button>Subscribe</button></form>}
    {bad && <p role="alert" className="err" style={{ marginTop: 8 }}>Please enter a valid email address.</p>}
  </div></section>)
}
export default function Footer() {
  const L = (t, items) => <div><h4>{t}</h4><ul>{items.map(([a, b]) => <li key={a}><Link to={b}>{a}</Link></li>)}</ul></div>
  return (<footer className="ftr">
    <div className="ftr-g">
      <div><div style={{ filter: 'invert(1)' }}><Logo /></div><p style={{ marginTop: 20, maxWidth: 34, opacity: .7, fontSize: 14, width: 280 }}>Contemporary silhouettes. Timeless Indian craftsmanship.</p><p style={{ marginTop: 12, opacity: .5, fontSize: 12 }}>Sample copy — pending owner approval.</p></div>
      {L('Shop', [['New In', '/collections/new-in'], ['Lehengas', '/collections/lehengas'], ['Sarees', '/collections/sarees'], ['Suit Sets', '/collections/suit-sets'], ['Bridal', '/collections/bridal']])}
      {L('Help', [['Contact', '/page/contact'], ['Shipping', '/page/shipping'], ['Returns', '/page/returns'], ['Size guide', '/page/size-guide'], ['FAQs', '/page/faqs']])}
      {L('Bouquet', [['About Bouquet', '/page/about'], ['Privacy', '/page/privacy'], ['Terms', '/page/terms'], ['Admin (demo)', '/admin']])}
    </div>
    <div className="ftr-b"><span>© {new Date().getFullYear()} Bouquet — The Ethnic Edit. Demonstration storefront.</span><span>Instagram · Pinterest (placeholders — connect real accounts)</span></div>
  </footer>)
}
