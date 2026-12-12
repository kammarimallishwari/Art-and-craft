import { useRef } from 'react'
import { Link } from 'react-router-dom'
import HeroSlider from '../components/HeroSlider'
import ProductCard from '../components/ProductCard'
import { categories } from '../data'
import { useStore } from '../context/StoreContext'

function ProductCarousel({ title, eyebrow, items, link = '/shop' }) {
  const rail = useRef(null)
  const move = direction => rail.current?.scrollBy({ left: direction * Math.max(280, rail.current.clientWidth * 0.78), behavior: 'smooth' })
  return <section className="section product-carousel-section">
    <div className="container">
      <div className="section-heading carousel-heading">
        <div><span className="eyebrow">{eyebrow}</span><h2>{title}</h2></div>
        <div className="carousel-actions"><Link to={link} className="text-link">View all ↗</Link><button onClick={() => move(-1)} aria-label={`Previous ${title}`}><i className="bi bi-chevron-left"/></button><button onClick={() => move(1)} aria-label={`Next ${title}`}><i className="bi bi-chevron-right"/></button></div>
      </div>
      <div className="product-rail" ref={rail}>
        {items.map(p => <div className="product-rail-item" key={p.id}><ProductCard product={p}/></div>)}
      </div>
    </div>
  </section>
}

export default function Home() {
  const { products } = useStore()
  const trending = products.slice(0, 12)
  const newArrivals = products.slice(12, 24)
  const handmade = products.filter(p => ['Handmade Earrings','Handmade Jewellery','Bird Art & Crafts','Resin Art','Clay & Pottery Art','Crochet & Yarn Crafts'].includes(p.category)).slice(0, 12)
  return <>
    <HeroSlider />
    <div className="deal-marquee" aria-label="CRAFTORA offers"><div className="deal-marquee-track">{Array.from({ length: 2 }).map((_, i) => <span key={i}>✦ CREATIVE DAYS SALE <b>UP TO 40% OFF</b> <i>✦</i> FREE SHIPPING ON ORDERS ABOVE ₹999 <i>✦</i> NEW CRAFT KITS JUST ARRIVED <i>✦</i> MAKE • CREATE • INSPIRE <i>✦</i></span>)}</div></div>

    <section className="section container category-section">
      <div className="section-heading"><div><span className="eyebrow">FIND YOUR NEXT PROJECT</span><h2>Explore art & craft categories</h2><p className="section-subtitle">Only paintings, handmade jewellery, bird art and creative crafts.</p></div><Link to="/categories" className="text-link">See all categories ↗</Link></div>
      <div className="category-grid category-grid-rich">{categories.map((c, i) => <Link to={`/shop?category=${encodeURIComponent(c.name)}`} className="category-tile" key={c.id}><img src={`https://images.unsplash.com/${c.image}?auto=format&fit=crop&w=720&q=85`} alt={c.name} loading={i > 7 ? 'lazy' : 'eager'}/><div><span>{c.description}</span><h3>{c.name}</h3></div><i className="bi bi-arrow-up-right"/></Link>)}</div>
    </section>

    <ProductCarousel title="Trending art & handmade crafts" eyebrow="LOVED BY OUR MAKERS" items={trending}/>

    <section className="maker-banner maker-banner-photo"><div className="container maker-content"><span className="eyebrow">A LITTLE INSPIRATION</span><h2>Made by hand.<br/><em>Loved by heart.</em></h2><p>Discover original artwork, handmade earrings, bird creations and beautiful crafts made with heart.</p><Link to="/shop" className="btn btn-light">Explore art & crafts <i className="bi bi-arrow-up-right"/></Link></div></section>

    <ProductCarousel title="Fresh handmade creations" eyebrow="JUST ARRIVED" items={newArrivals}/>

    <ProductCarousel title="Handmade jewellery & bird art" eyebrow="MADE WITH LOVE" items={handmade}/>

    <section className="section section-beige"><div className="container"><div className="newsletter"><div><span className="eyebrow">STAY INSPIRED</span><h2>Good things, delivered.</h2><p>Get updates about new collections, offers and creative ideas.</p></div><form onSubmit={e=>{e.preventDefault();alert('Thank you for subscribing!')}}><input type="email" placeholder="Your email address" required/><button className="btn btn-green">Subscribe</button></form></div></div></section>
  </>
}
