import {createContext,useContext,useEffect,useMemo,useState} from 'react'
import {products as sampleProducts} from '../data'
const StoreContext=createContext(null)
const read=(key,fallback)=>{try{return JSON.parse(localStorage.getItem(key))??fallback}catch{return fallback}}
export function StoreProvider({children}){
 const [cart,setCart]=useState(()=>read('craftora-cart',[]))
 const [wishlist,setWishlist]=useState(()=>read('craftora-wishlist',[]))
 const [orders,setOrders]=useState(()=>read('craftora-orders',[]))
 const [user,setUser]=useState(()=>read('craftora-user',null))
 const products=sampleProducts
 useEffect(()=>localStorage.setItem('craftora-cart',JSON.stringify(cart)),[cart])
 useEffect(()=>localStorage.setItem('craftora-wishlist',JSON.stringify(wishlist)),[wishlist])
 useEffect(()=>localStorage.setItem('craftora-orders',JSON.stringify(orders)),[orders])
 useEffect(()=>{if(user)localStorage.setItem('craftora-user',JSON.stringify(user));else localStorage.removeItem('craftora-user')},[user])
 const addToCart=p=>setCart(old=>{const f=old.find(x=>x.id===p.id);return f?old.map(x=>x.id===p.id?{...x,quantity:x.quantity+1}:x):[...old,{...p,quantity:1}]})
 const changeQty=(id,n)=>setCart(old=>old.map(x=>x.id===id?{...x,quantity:Math.max(1,x.quantity+n)}:x))
 const removeFromCart=id=>setCart(old=>old.filter(x=>x.id!==id))
 const toggleWishlist=p=>setWishlist(old=>old.some(x=>x.id===p.id)?old.filter(x=>x.id!==p.id):[...old,p])
 const login=(profile)=>setUser(profile)
 const logout=()=>setUser(null)
 const value=useMemo(()=>({cart,wishlist,orders,setOrders,addToCart,changeQty,removeFromCart,toggleWishlist,setCart,products,user,login,logout}),[cart,wishlist,orders,user])
 return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}
export const useStore=()=>useContext(StoreContext)
