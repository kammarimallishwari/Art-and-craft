import { Routes, Route, useLocation } from 'react-router-dom'
import { StoreProvider } from './context/StoreContext'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import Shop from './pages/Shop'
import { Categories, ProductDetails, Cart, Wishlist, Checkout, Confirmation, Orders, SimplePage } from './pages/Pages'
import { AboutPage, ContactPage } from './pages/InfoPages'
import Login from './pages/Login'
function Layout(){const location=useLocation();return <><Header/><Routes><Route path="/" element={<Home/>}/><Route path="/shop" element={<Shop/>}/><Route path="/categories" element={<Categories/>}/><Route path="/product/:id" element={<ProductDetails/>}/><Route path="/cart" element={<Cart/>}/><Route path="/wishlist" element={<Wishlist/>}/><Route path="/checkout" element={<Checkout/>}/><Route path="/confirmation" element={<Confirmation/>}/><Route path="/orders" element={<Orders/>}/><Route path="/login" element={<Login/>}/><Route path="/about" element={<AboutPage/>}/><Route path="/contact" element={<ContactPage/>}/><Route path="/faq" element={<SimplePage title="Frequently asked questions" subtitle="Orders in this demo are stored in your browser. Real payments and live delivery tracking are not enabled."/>}/><Route path="*" element={<SimplePage title="Page not found" subtitle="The page you are looking for does not exist."/>}/></Routes><Footer/></>}
export default function App(){return <StoreProvider><Layout/></StoreProvider>}
