'use client';

import {useEffect, useRef, useState} from 'react';
import Link from 'next/link';
import {motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform} from 'framer-motion';
import {Gift} from 'lucide-react';
import {stores, type Item} from '@/lib/catalog';
import {useShop} from './context';
import {Button, Cta} from './ui';

const scenes = [
 {image:'dough', title:['Masa.','Dough.'], text:['Todo empieza con las manos en la masa.','It starts with flour on our hands.']},
 {image:'oven', title:['Fuego.','Fire.'], text:['Piedra caliente, bordes tostados.','Hot stone. Blistered edges.']},
 {image:'table', title:['Mesa.','Together.'], text:['La última porción se negocia.','The last slice is up for negotiation.']},
];

export function EditorialHero({onSpin}:{onSpin:()=>void}) {
 const {t,locale}=useShop();
 const ref=useRef<HTMLElement>(null);
 const reduced=useReducedMotion();
 const [desktop,setDesktop]=useState(false);
 const [scene,setScene]=useState(0);
 const {scrollYProgress}=useScroll({target:ref,offset:['start start','end end']});
 const inset=useTransform(scrollYProgress,[0,.45],[13,0]);
 const clip=useTransform(inset,v=>'inset(0 '+v+'%)');
 const drift=useTransform(scrollYProgress,[0,.65],[0,140]);
 const leftX=useTransform(drift,v=>-v);
 const rotate=useTransform(scrollYProgress,[0,.65],[-7,-17]);
 const active=desktop&&!reduced;
 useEffect(()=>{
  const media=window.matchMedia('(min-width: 900px)');
  const update=()=>setDesktop(media.matches);
  update();media.addEventListener('change',update);
  return()=>media.removeEventListener('change',update);
 },[]);
 useMotionValueEvent(scrollYProgress,'change',v=>{
  if(active)setScene(Math.min(2,Math.floor(v*3)));
 });
 function choose(index:number) {
  setScene(index);
  if(active&&ref.current){
   const top=ref.current.getBoundingClientRect().top+window.scrollY;
   window.scrollTo({top:top+(ref.current.offsetHeight-window.innerHeight)*(index/3+.08),behavior:'instant'});
  }
 }
 const lang=locale==='es'?0:1;
 return <section ref={ref} className="cinema" data-active={active}>
  <div className="cinema-stage">
   <div className="cinema-top"><span>{t('PIZZERÍA DE MASA MADRE','SOURDOUGH PIZZERIA')}</span><span>72 h · {t('Hecha a mano','Made by hand')}</span></div>
   <motion.div className="cinema-photo" style={active?{clipPath:clip}:undefined}>
    {scenes.map((entry,i)=><img key={entry.image} src={'/editorial/'+entry.image+'.webp'} width="1200" height="800" alt={i===scene?t('Masa, horno y mesa de Pizzatita','Dough, oven and table at Pizzatita'):''} aria-hidden={i!==scene} fetchPriority={i===0?'high':'auto'} className={scene===i?'visible':''}/>)}
   </motion.div>
   <motion.img className="cinema-print print-left" src="/editorial/crust.webp" width="600" height="400" alt={t('Detalle del borde aireado y tostado','Airy, blistered crust detail')} style={active?{x:leftX,rotate}:undefined}/>
   <motion.img className="cinema-print print-right" src="/pizza.webp" width="600" height="400" alt={t('Peppe Picante con albahaca','Peppe Heat with basil')} style={active?{x:drift}:undefined}/>
   <div className="cinema-copy">
    <span className="eyebrow">{t('PIZZATITA BUENA MASA','PIZZATITA BUENA MASA')}</span>
    <h1>{t('La buena masa','Good dough.')}<br/><em>{t('hace lío.','Good trouble.')}</em></h1>
    <p>{t('72 horas de paciencia, un horno que ruge y pizzas para volver a pedir.','72 hours of patience, a roaring oven, and pizza worth ordering again.')}</p>
    <div className="choices"><Cta href="/build-your-own">{t('Armá tu pizza','Build your pizza')}</Cta><Cta href="/menu" alt>{t('Ver el menú','Explore the menu')}</Cta></div>
   </div>
   <div className="cinema-bottom">
    <div className="scene-copy"><strong>{scenes[scene].title[lang]}</strong><p>{scenes[scene].text[lang]}</p></div>
    <div className="scene-controls" aria-label={t('Escenas de la portada','Opening scenes')}>{scenes.map((entry,i)=><button key={entry.image} aria-pressed={scene===i} onClick={()=>choose(i)} aria-label={entry.title[lang]}><span>0{i+1}</span></button>)}</div>
    <Button className="spin-link" onClick={onSpin}><Gift size={18}/>{t('Girás y ganás','Spin to win')}</Button>
   </div>
  </div>
 </section>;
}

export function PizzaStories({customize}:{customize:(item:Item)=>void}) {
 const {items,locale,t,format,add}=useShop();
 const headlines=[t('Un poco de picante. Mucha personalidad.','A little heat. Plenty of character.'),t('La de siempre, bien hecha.','The classic, done right.'),t('Hoy se come con las manos.','Hands-on dining, tonight.')];
 return <section className="pizza-stories" id="favorites">
  <div className="wrap editorial-heading"><span className="eyebrow">{t('DEL HORNO A TU MESA','FROM OUR OVEN TO YOUR TABLE')}</span><div className="between"><h2>{t('Las más pedidas.','House favorites.')}</h2><Link className="text-link" href="/menu">{t('Ver las 28 opciones','Explore all 28 items')}</Link></div></div>
  {['peppe','marga','trufa'].map((id,index)=>{
   const item=items.find(it=>it.id===id);
   return item&&<PizzaStory key={id} item={item} index={index} headline={headlines[index]} customize={()=>customize(item)} add={()=>add({id,quantity:1})} price={format(item.price)} locale={locale}/>;
  })}
 </section>;
}
function PizzaStory({item,index,headline,customize,add,price,locale}:{item:Item;index:number;headline:string;customize:()=>void;add:()=>void;price:string;locale:'es'|'en'}) {
 const {t}=useShop();
 const ref=useRef<HTMLElement>(null);
 const reduced=useReducedMotion();
 const {scrollYProgress}=useScroll({target:ref,offset:['start end','center center']});
 const rotateY=useTransform(scrollYProgress,[0,1],[52,0]);
 const y=useTransform(scrollYProgress,[0,1],[55,0]);
 const image=item.id==='peppe'?'/pizza.webp':'/editorial/'+item.id+'.webp';
 return <article ref={ref} className={'pizza-story story-'+index}>
  <div className="story-copy">
   <span className="eyebrow">{item.name[locale]}</span><h3>{headline}</h3><p>{item.details[locale]}.</p>
   <div className="story-spec"><span>{t('Grande · 14 pulgadas','Large · 14 inches')}</span><strong>{price}</strong></div>
   <div className="choices"><Button onClick={customize}>{t('Personalizar','Customize')}</Button><Button className="secondary" onClick={add}>{t('Agregar al carrito','Add to bag')}</Button></div>
  </div>
  <div className="story-stage">
   <img className="story-shadow" src={image} alt="" loading="lazy" width="1000" height="667"/>
   <motion.img className="story-photo" src={image} alt={item.name[locale]+' — '+item.details[locale]} loading="lazy" width="1000" height="667" style={reduced?undefined:{rotateY,y}}/>
   <span className="story-caption">{item.name[locale]} · {t('Masa madre, horno de leña','Sourdough, wood-fired')}</span>
  </div>
 </article>;
}

export function DoughStory(){
 const {t}=useShop();
 return <section className="dough-story wrap">
  <div className="dough-pictures"><img src="/editorial/dough.webp" alt={t('Manos estirando masa fresca sobre una mesa enharinada','Hands stretching fresh dough on a floured workbench')} width="1000" height="667" loading="lazy"/><img src="/editorial/crust.webp" alt={t('Miga abierta de la masa madre horneada','Open crumb of baked sourdough crust')} width="700" height="467" loading="lazy"/></div>
  <div className="dough-copy"><span className="eyebrow">{t('EL SECRETO ESTÁ EN LA MASA','IT STARTS WITH THE DOUGH')}</span><h2>{t('72 horas valen la espera.','72 hours worth waiting for.')}</h2>
  <ol>{[
   ['0 h',t('Masa viva','Living dough'),t('Alimentamos la masa madre y mezclamos en tandas chicas.','We feed our starter and mix in small batches.')],
   ['24 h',t('Fermentación lenta','Slow fermentation'),t('El frío desarrolla el sabor y una miga ligera.','Cool temperatures build flavor and an airy crumb.')],
   ['72 h',t('Directo al fuego','Straight to the fire'),t('Estiramos a mano y horneamos sobre piedra caliente.','We stretch by hand and bake on hot stone.')]
  ].map(([time,title,body])=><li key={time}><b>{time}</b><div><h3>{title}</h3><p>{body}</p></div></li>)}</ol><Link className="text-link" href="/about">{t('Conocé nuestra cocina','Meet our kitchen')}</Link></div>
 </section>;
}

export function LabInterlude(){
 const {t}=useShop();
 const [top,setTop]=useState(false);
 return <section className="lab-interlude">
  <div className="wrap lab-interlude-grid"><div><span className="eyebrow">{t('LABORATORIO DE PIZZA','PIZZA LAB')}</span><h2>{t('La próxima lleva tu nombre.','The next one has your name on it.')}</h2><p>{t('Elegí la masa, sumá lo que te gusta y bautizá tu creación. Nosotros ponemos el fuego.','Choose your dough, add your favorites and name your creation. We bring the fire.')}</p><Cta href="/build-your-own">{t('Armá tu pizza','Build your pizza')}</Cta></div>
  <div className="lab-teaser"><img src={top?'/pizza.webp':'/editorial/marga.webp'} alt={top?t('Pizza con pepperoni','Pizza with pepperoni'):t('Pizza de mozzarella y albahaca','Mozzarella and basil pizza')} width="1000" height="667" loading="lazy"/><Button className="topping-toggle" aria-pressed={top} onClick={()=>setTop(!top)}>{top?t('Volver a la clásica','Back to the classic'):t('Sumale pepperoni','Add pepperoni')}</Button></div></div>
 </section>;
}

export function Neighborhoods(){
 const {t,locale}=useShop();
 const [selected,setSelected]=useState(stores[0].id);
 const [zip,setZip]=useState('');
 const [hour,setHour]=useState<number|null>(null);
 const store=stores.find(s=>s.id===selected)!;
 useEffect(()=>{
  const update=()=>setHour(Number(new Intl.DateTimeFormat('en-US',{hour:'numeric',hourCycle:'h23',timeZone:'America/New_York'}).format(new Date())));
  update();const timer=setInterval(update,60000);return()=>clearInterval(timer);
 },[]);
 return <section className="neighborhoods wrap" id="locations">
  <div className="neighborhood-photo"><img src="/editorial/table.webp" width="1000" height="667" loading="lazy" alt={t('Una mesa de pizzas para compartir','A table of pizzas to share')}/></div>
  <div className="neighborhood-copy"><span className="eyebrow">{t('LOCALES DE DEMOSTRACIÓN','DEMO LOCATIONS')}</span><h2>{t('Nos vemos en el barrio.','See you in the neighborhood.')}</h2>
   <div className="location-tabs">{stores.map(s=><button key={s.id} aria-pressed={s.id===selected} onClick={()=>setSelected(s.id)}>{s.name[locale]}</button>)}</div>
   <div className="location-details"><h3>{store.name[locale]}</h3><p>{store.address}</p><p>{t('Todos los días','Daily')} · 12:00–22:00 ET</p>{hour!==null&&<b>{hour>=12&&hour<22?t('Abierto ahora','Open now'):t('Cerrado ahora','Closed now')}</b>}</div>
   <label>{t('Consultá tu código postal','Check your ZIP code')}<input inputMode="numeric" maxLength={5} value={zip} onChange={e=>setZip(e.target.value.replace(/\D/g,''))} placeholder="11201"/></label>
   {zip.length===5&&<p role="status">{store.zips.includes(zip)?t('Llegamos a tu barrio. Elegí tu pizza.','We deliver to you. Choose your pizza.'):t('Este local no cubre ese código. Probá otro local o elegí retiro.','This location does not serve that ZIP. Try another location or choose pickup.')}</p>}
   <Link className="text-link" href="/menu">{t('Elegí tu pizza','Choose your pizza')}</Link>
  </div>
 </section>;
}

export function CateringClose(){
 const {t}=useShop();
 return <section className="catering-close"><img src="/editorial/oven.webp" alt="" width="1200" height="800" loading="lazy"/><div className="wrap"><span className="eyebrow">CATERING</span><h2>{t('Hacé lugar en la mesa.','Make room at the table.')}</h2><p>{t('Cumpleaños, reuniones y esas juntadas que terminan con una porción más.','Birthdays, work gatherings and evenings that call for one more slice.')}</p><Cta href="/catering">{t('Calculá tu evento','Plan your event')}</Cta></div></section>;
}

