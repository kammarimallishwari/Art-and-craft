import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap-icons/font/bootstrap-icons.css'
import './styles.css'
import App from './App.jsx'

// Graceful image fallback: try a product-specific backup photo, then a local SVG card.
function makeFallback(label = 'CRAFTORA') {
  const safe = String(label).replace(/[<>&"']/g, '').slice(0, 42) || 'CRAFTORA'
  const palettes = [
    ['#fce7d8', '#e9a7a0', '#8a4f48'],
    ['#e5efdf', '#a7c69c', '#355b42'],
    ['#e9e4fa', '#b7a8e8', '#51427d'],
    ['#fff0c9', '#f1c36d', '#79551f']
  ]
  const n = [...safe].reduce((a, c) => a + c.charCodeAt(0), 0) % palettes.length
  const [start, end, ink] = palettes[n]
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="900" height="900" viewBox="0 0 900 900"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${start}"/><stop offset="1" stop-color="${end}"/></linearGradient></defs><rect width="900" height="900" fill="url(#g)"/><circle cx="700" cy="190" r="150" fill="#fff" opacity=".22"/><circle cx="180" cy="730" r="210" fill="#fff" opacity=".18"/><path d="M280 560 Q450 260 620 560 Z" fill="#fff" opacity=".36"/><text x="450" y="650" text-anchor="middle" font-family="Arial,sans-serif" font-size="42" font-weight="700" fill="${ink}">CRAFTORA</text><text x="450" y="710" text-anchor="middle" font-family="Arial,sans-serif" font-size="27" fill="${ink}">${safe}</text></svg>`
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`
}

document.addEventListener('error', (event) => {
  const img = event.target
  if (!(img instanceof HTMLImageElement) || img.dataset.craftoraFallback === 'final') return
  const label = img.alt || 'Creative collection'
  if (!img.dataset.craftoraFallback) {
    img.dataset.craftoraFallback = 'backup'
    const seed = encodeURIComponent(label.toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 45) || 'craftora')
    img.src = `https://picsum.photos/seed/${seed}/900/900`
  } else {
    img.dataset.craftoraFallback = 'final'
    img.src = makeFallback(label)
  }
}, true)

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode><BrowserRouter><App /></BrowserRouter></React.StrictMode>
)
