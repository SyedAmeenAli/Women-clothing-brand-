import React from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import '@fontsource-variable/bodoni-moda/opsz.css'
import '@fontsource-variable/bodoni-moda/opsz-italic.css'
import '@fontsource/dm-sans/400.css'
import '@fontsource/dm-sans/500.css'
import '@fontsource/dm-sans/600.css'
import './styles.css'
import App from './App.jsx'
import { StoreProvider } from './store.jsx'
createRoot(document.getElementById('root')).render(
  <BrowserRouter><StoreProvider><App /></StoreProvider></BrowserRouter>
)
