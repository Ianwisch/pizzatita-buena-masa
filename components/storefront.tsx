'use client';
import {useState} from 'react';
import Link from 'next/link';
import {AnimatePresence,MotionConfig,motion} from 'framer-motion';
import {CircleHelp,Globe,Menu as MenuIcon,Package,ShoppingBag,Slice} from 'lucide-react';
import {useShop} from './context';
import {Button,Modal} from './ui';
import {Home,Menu,Lab,Deals,About} from './pages';
import {Catering,Support,Chat} from './service';
import {Cart,Checkout,Tracker} from './orders';

export function Storefront({view,orderId}:{view:string;orderId?:string}){
 return <MotionConfig reducedMotion="user"><Shell view={view} orderId={orderId}/></MotionConfig>;
}
function Shell({view,orderId}:{view:string;orderId?:string}){
 const {t,locale,setLocale,lines,cart,setCart}=useShop();
 const [nav,setNav]=useState(false);
 const [chat,setChat]=useState(false);
 const links=[['menu',t('Menú','Menu')],['build-your-own',t('Laboratorio','Pizza Lab')],['deals',t('Promos','Deals')],['about',t('Nosotros','Our Story')],['catering','Catering'],['support',t('Ayuda','Support')]];
 const count=lines.reduce((sum,line)=>sum+line.quantity,0);
 const brand=<><span className="brand-mark"><Slice size={23}/></span><span>Pizzatita <small>BUENA MASA</small></span></>;
 const pages:Record<string,React.ReactNode>={home:<Home/>,menu:<Menu/>, 'build-your-own':<Lab/>,deals:<Deals/>,about:<About/>,catering:<Catering/>,support:<Support/>,checkout:<Checkout/>, 'track-order':<Tracker key={orderId} id={orderId}/>};
 return <>
  <a className="skip" href="#main">{t('Saltar al contenido','Skip to content')}</a>
  <header><div className="wrap header">
   <Link href="/" className="brand" aria-label="Pizzatita Buena Masa">{brand}</Link>
   <nav className="desktop" aria-label={t('Principal','Main')}>{links.slice(0,5).map(([url,label])=><Link key={url} aria-current={view===url?'page':undefined} href={'/'+url}>{label}</Link>)}</nav>
   <div className="controls">
    <button className="icon language" aria-label={t('Switch to English','Cambiar a español')} onClick={()=>setLocale(locale==='es'?'en':'es')}><Globe size={16}/>{locale==='es'?'EN':'ES'}</button>
    <Link href="/track-order" className="icon tracker-icon" aria-label={t('Rastrear pedido','Track order')}><Package size={21}/></Link>
    <button className="icon bag" onClick={()=>setCart(true)} aria-label={t('Abrir carrito','Open cart')}><ShoppingBag size={21}/><motion.span key={count} initial={{scale:.72}} animate={{scale:1}} transition={{type:'spring'}}>{count}</motion.span></button>
    <button className="icon mobile" aria-expanded={nav} aria-label={t('Abrir navegación','Open navigation')} onClick={()=>setNav(true)}><MenuIcon size={22}/></button>
   </div>
  </div></header>
  {nav&&<Modal title={t('Explorá Pizzatita','Explore Pizzatita')} close={()=>setNav(false)} side><nav className="stack nav-drawer">{links.map(([url,label])=><Link key={url} href={'/'+url} onClick={()=>setNav(false)}>{label}</Link>)}<Link href="/track-order" onClick={()=>setNav(false)}>{t('Rastrear pedido','Track order')}</Link></nav></Modal>}
  <AnimatePresence mode="wait"><motion.main id="main" key={view+(orderId??'')} initial={{opacity:0,y:8}} animate={{opacity:1,y:0}} exit={{opacity:0}} transition={{duration:.18}}>{pages[view]}</motion.main></AnimatePresence>
  <footer><div className="wrap footer-wordmark" aria-hidden="true">Pizzatita<span>BUENA MASA</span></div><div className="wrap footer-grid"><div><Link href="/" className="brand">{brand}</Link><p>{t('Masa madre, fuego y buena compañía.','Sourdough, fire and good company.')}</p><small>{t('Proyecto de portfolio · Pizzería ficticia','Portfolio project · Fictional pizzeria')}</small></div><nav aria-label={t('Explorá','Explore')}>{links.map(([url,label])=><Link key={url} href={'/'+url}>{label}</Link>)}</nav><div><Link href="/track-order">{t('Rastrear pedido','Track order')}</Link><p>{t('Precios de demostración en USD.','Demo prices in USD.')}</p></div></div><div className="wrap footer-bottom"><Link href="/about#credits">{t('Fotografías y privacidad','Photography & privacy')}</Link><button onClick={()=>window.scrollTo({top:0,behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})}>{t('Volver arriba','Back to top')}</button></div></footer>
  <Button className="chat-trigger" aria-label={t('Abrir chat','Open chat')} onClick={()=>setChat(true)}><CircleHelp size={22}/><span>{t('Ayuda','Help')}</span></Button>
  {chat&&<Modal title={t('Chat de Pizzatita','Pizzatita chat')} close={()=>setChat(false)} side><Chat/></Modal>}
  {cart&&<Cart/>}
 </>;
}

