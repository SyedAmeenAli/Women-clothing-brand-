import React from 'react'
import { useParams, Link } from 'react-router-dom'
import { Btn } from '../components/ui.jsx'
const PAGES = {
  about: ['About Bouquet', 'Bouquet is a contemporary ethnic-wear label. Sample copy — the owner should replace this with the approved brand story.'],
  contact: ['Contact', 'Sample contact page. Add real email, phone and address here.'],
  shipping: ['Shipping', 'Sample policy: complimentary shipping on orders above ₹4,999. Standard delivery 3–5 business days.'],
  returns: ['Returns', 'Sample policy: returns accepted within 7 days of delivery on unworn items. Pending owner confirmation.'],
  'size-guide': ['Size guide', 'XS (bust 32") · S (34") · M (36") · L (38") · XL (40") · XXL (42"). Sample measurements — confirm before launch.'],
  faqs: ['FAQs', 'Sample FAQs will appear here.'],
  privacy: ['Privacy', 'Placeholder privacy policy — requires legal review.'],
  terms: ['Terms', 'Placeholder terms of service — requires legal review.'],
}
export default function Static({ slug: fixed }) {
  const { slug } = useParams(); const [t, b] = PAGES[fixed || slug] || ['Not found', 'This page does not exist.']
  return <div className="wrap pg pt"><h1 className="h-l">{t}</h1><p>{b}</p><div style={{ marginTop: 28 }}><Btn to="/" kind="outline">Back home</Btn></div></div>
}
export const Account = () => <div className="wrap pg pt"><h1 className="h-l">Account</h1><p>Sign-in is not connected in this demo. Your bag and wishlist are saved on this device.</p></div>
