import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import ProductCard from '../components/ProductCard'
import { categories } from '../data'
import { useStore } from '../context/StoreContext'
export default function Shop() {
 const {products}=useStore()
 const [params]=useSearchParams(); const [query,setQuery]=useState(''); const [category,setCategory]=useState(params.get('category')||'All'); const [sort,setSort]=useState('featured')
 const filtered=useMemo(()=>{let list=products.filter(p=>(category==='All'||p.category===category)&&p.name.toLowerCase().includes(query.toLowerCase()));if(sort==='low')list.sort((a,b)=>a.price-b.price);if(sort==='high')list.sort((a,b)=>b.price-a.price);if(sort==='rating')list.sort((a,b)=>b.rating-a.rating);return list},[category,query,sort])
 return <main className="container page-space"><div className="page-heading"><span className="eyebrow">THE CRAFTORA COLLECTION</span><h1>Shop all products</h1><p>Tools, treasures and thoughtful essentials for every creative idea.</p></div><div className="shop-toolbar"><input className="form-control" placeholder="Search products..." value={query} onChange={e=>setQuery(e.target.value)}/><select className="form-select" value={category} onChange={e=>setCategory(e.target.value)}><option>All</option>{categories.map(x=><option key={x.id}>{x.name}</option>)}</select><select className="form-select" value={sort} onChange={e=>setSort(e.target.value)}><option value="featured">Featured</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option><option value="rating">Top rated</option></select></div><p className="muted small">{filtered.length} products found</p><div className="row g-4">{filtered.map(p=><div className="col-6 col-md-4 col-lg-3" key={p.id}><ProductCard product={p}/></div>)}</div>{!filtered.length&&<div className="empty-state">No products found. Try another search.</div>}</main>
}
