import { Link } from 'react-router-dom'
export default function Footer() {
 return <footer className="footer"><div className="container"><div className="row g-4">
  <div className="col-md-5"><div className="footer-brand">CRAFTORA.</div><p>Where creativity finds its home. Discover art, craft and stationery essentials made for curious minds.</p></div>
  <div className="col-6 col-md-3"><h6>Explore</h6><Link to="/shop">Shop all</Link><Link to="/categories">Categories</Link><Link to="/about">About us</Link></div>
  <div className="col-6 col-md-4"><h6>Customer care</h6><Link to="/contact">Contact</Link><Link to="/orders">My orders</Link><Link to="/faq">FAQs</Link></div>
 </div><hr/><div className="footer-bottom">© 2026 CRAFTORA. All rights reserved. <span>Instagram · Pinterest · Facebook</span></div></div></footer>
}
