import React, { useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import { BagDrawer, SearchOverlay, Toast } from './components/Overlays.jsx'
import Home from './pages/Home.jsx'
import Collection from './pages/Collection.jsx'
import Product from './pages/Product.jsx'
import Checkout from './pages/Checkout.jsx'
import Admin from './pages/Admin.jsx'
import Static, { Account } from './pages/Static.jsx'

export default function App() {
  const loc = useLocation(); const admin = loc.pathname.startsWith('/admin')
  useEffect(() => { if (!loc.pathname.startsWith('/products')) window.scrollTo(0, 0) }, [loc.pathname])
  return (<>
    <a className="skip" href="#main">Skip to content</a>
    {!admin && <><div className="ann">Complimentary shipping on orders above ₹4,999</div><Header /></>}
    <main id="main">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/collections/:slug" element={<Collection key={loc.pathname} />} />
        <Route path="/wishlist" element={<Collection wishlist />} />
        <Route path="/products/:slug" element={<Product />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/account" element={<Account />} />
        <Route path="/page/:slug" element={<Static />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="*" element={<Static slug="404" />} />
      </Routes>
    </main>
    {!admin && <Footer />}
    <BagDrawer /><SearchOverlay /><Toast />
  </>)
}
