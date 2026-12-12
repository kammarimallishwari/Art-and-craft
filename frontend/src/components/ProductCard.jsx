import { Link } from 'react-router-dom'
import { imageUrl } from '../data'
import { useStore } from '../context/StoreContext'
export default function ProductCard({ product }) {
 const { addToCart, wishlist, toggleWishlist } = useStore()
 const saved = wishlist.some(x => x.id === product.id)
 return <article className="product-card">
  <div className="product-image"><Link to={`/product/${product.id}`}><img src={imageUrl(product.image)} alt={product.name}/></Link><span className="product-tag">{product.tag}</span><button className={`wish-btn ${saved?'saved':''}`} onClick={()=>toggleWishlist(product)} aria-label="Toggle wishlist"><i className={`bi ${saved?'bi-heart-fill':'bi-heart'}`}/></button></div>
  <div className="product-info"><small>{product.category}</small><Link className="product-name" to={`/product/${product.id}`}>{product.name}</Link><div className="product-meta"><span>★ {product.rating}</span><strong>₹{product.price}</strong></div><button className="add-btn" onClick={()=>addToCart(product)}>Add to cart <i className="bi bi-plus-lg"/></button></div>
 </article>
}
