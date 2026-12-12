import { useEffect, useState } from 'react'
const slides = [
 {eyebrow:'ART THAT MAKES YOU SMILE',title:'Bring colour',accent:'into your world.',copy:'Explore beautiful paintings, one-of-a-kind handmade creations and art made with heart.',image:'https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=2200&q=90',button:'Explore art & crafts'},
 {eyebrow:'HANDMADE WITH LOVE',title:'Little details,',accent:'big creativity.',copy:'Discover clay earrings, beaded jewellery, resin keepsakes and handcrafted treasures.',image:'https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=2200&q=90',button:'Shop handmade jewellery'},
 {eyebrow:'FOR THE LOVE OF NATURE',title:'Birds, blooms',accent:'& beautiful art.',copy:'Find charming bird artwork, paper crafts, floral creations and colourful home accents.',image:'https://images.unsplash.com/photo-1444464666168-49d633b86797?auto=format&fit=crop&w=2200&q=90',button:'Discover bird art'}
]
export default function HeroSlider(){
 const [active,setActive]=useState(0)
 useEffect(()=>{const timer=setInterval(()=>setActive(v=>(v+1)%slides.length),5000);return()=>clearInterval(timer)},[])
 const slide=slides[active]
 return <section className="hero hero-fullbleed" style={{backgroundImage:`linear-gradient(90deg,rgba(15,25,18,.82),rgba(15,25,18,.48) 52%,rgba(15,25,18,.08)),url("${slide.image}")`}} aria-label="CRAFTORA art and handmade collection">
  <div className="container hero-fullbleed-inner"><div className="hero-copy hero-copy-light" key={active}><span className="eyebrow">{slide.eyebrow}</span><h1>{slide.title}<em>{slide.accent}</em></h1><p>{slide.copy}</p><a href="/shop" className="btn btn-hero">{slide.button} <i className="bi bi-arrow-up-right"/></a><div className="slider-controls slider-controls-light"><button onClick={()=>setActive((active+slides.length-1)%slides.length)} aria-label="Previous slide"><i className="bi bi-arrow-left"/></button><button onClick={()=>setActive((active+1)%slides.length)} aria-label="Next slide"><i className="bi bi-arrow-right"/></button><span>0{active+1} / 03</span><div className="slider-dots">{slides.map((_,i)=><button key={i} onClick={()=>setActive(i)} className={active===i?'active':''} aria-label={`Slide ${i+1}`}/>)}</div></div></div><div className="hero-fullbleed-note"><span>CRAFTORA</span><b>Only art. All heart.</b></div></div>
 </section>
}
