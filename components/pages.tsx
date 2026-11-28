'use client';
import {useEffect,useRef,useState,type FormEvent} from 'react';
import Link from 'next/link';
import {animate,motion,useInView,useMotionValue,useReducedMotion,useSpring} from 'framer-motion';
import {ArrowRight,Clock3,Flame,Gift,MapPin,Pizza,Plus,Salad,Sparkles,Star,Wine} from 'lucide-react';
import {bundles,categories,options,promos,reviewSeed,reviewTags,stores,tags,local,type I18n,type Item} from '@/lib/catalog';
import {unit,type Line} from '@/lib/commerce';
import {request,useShop} from './context';
import {Button,Cta,Intro,Modal,Options,Reveal} from './ui';

function ItemCard({item,customize,featured=false}:{item:Item;customize:()=>void;featured?:boolean}){
 const {locale,t,format,add,items}=useShop();
 const Icon=item.category==='drink'?Wine:item.category==='pizza'?Pizza:Salad;
 return <motion.article className={'item card '+(featured?'featured':'')} whileHover={{y:-5,rotate:featured?-.6:0}}>
  <button className={'item-art art-'+item.category+' art-'+item.id} onClick={customize} aria-label={item.name[locale]}>{item.id==='peppe'?<img src="/pizza.webp" alt=""/>:<Icon size={57} strokeWidth={1.25}/>}</button>
  <div className="item-body"><div className="between"><h3><button className="bare" onClick={customize}>{item.name[locale]}</button></h3><b>{format(item.price)}</b></div>
   <p>{item.details[locale]}</p>
   <div className="between"><div className="pills">{item.tags.map(tag=><span key={tag}>{tags[tag as keyof typeof tags]?.[locale]}</span>)}</div>
   <Button className="add" aria-label={t('Agregar ','Add ')+item.name[locale]} onClick={()=>add({id:item.id,quantity:1})}><Plus size={19}/></Button></div>
  </div>
 </motion.article>;
}
function ItemModal({item,close}:{item:Item;close:()=>void}){
 const {locale,t,format,add,items}=useShop();
 const [line,update]=useState<Line>({id:item.id,quantity:1});
 const toggle=(key:keyof typeof options.topping)=>update(l=>({...l,toppings:l.toppings?.includes(key)?l.toppings.filter(k=>k!==key):[...(l.toppings??[]),key]}));
 return <Modal title={item.name[locale]} close={close}><p>{item.details[locale]}</p><div className="stack">
  {item.category==='pizza'&&<><Options label={t('Tamaño','Size')} entries={options.size} value={line.size??'large'} change={v=>update({...line,size:v as Line['size']})}/><Options label={t('Masa','Crust')} entries={options.crust} value={line.crust??'classic'} change={v=>update({...line,crust:v as Line['crust']})}/><div className="choices">{Object.entries(options.topping).map(([key,value])=><Button key={key} className="chip" aria-pressed={line.toppings?.includes(key as keyof typeof options.topping)??false} onClick={()=>toggle(key as keyof typeof options.topping)}>{value[locale]}</Button>)}</div></>}
  {item.category==='drink'&&<><Options label={t('Tamaño','Size')} entries={options.drink} value={line.drink??'regular'} change={v=>update({...line,drink:v as Line['drink']})}/><Options label={t('Hielo','Ice')} entries={options.ice} value={line.ice??'yes'} change={v=>update({...line,ice:v as Line['ice']})}/></>}
  <Button onClick={()=>{close();add(line);}}>{t('Agregar al carrito','Add to bag')} · {format(unit(line,items)??0)}</Button>
 </div></Modal>;
}
function FermentationHours({hours}:{hours:number}){
 const ref=useRef<HTMLElement>(null);
 const visible=useInView(ref,{once:true});
 const reduced=useReducedMotion();
 const [number,setNumber]=useState(0);
 useEffect(()=>{
  if(!visible||reduced)return;
  const controls=animate(0,hours,{duration:.85,onUpdate:value=>setNumber(Math.round(value))});
  return ()=>controls.stop();
 },[visible,reduced,hours]);
 return <strong ref={ref} aria-label={hours+' h'}>{reduced?hours:number} h</strong>;
}
export function Home(){
 const {t,locale,items,apply,explain}=useShop();
 const [selected,setSelected]=useState<Item|null>(null);
 const [wheel,setWheel]=useState(false);
 const [prize,setPrize]=useState('');
 const [spinning,setSpinning]=useState(false);
 const [rotation,setRotation]=useState(0);
 const [error,setError]=useState<unknown>(null);
 const [tick,setTick]=useState(0);
 const x=useSpring(useMotionValue(0)),y=useSpring(useMotionValue(0));
 useEffect(()=>{setPrize(sessionStorage.getItem('pbm.prize')??'');const timer=setInterval(()=>setTick(v=>v+1),5500);return()=>clearInterval(timer);},[]);
 async function spin(){
  if(prize||spinning)return;
  setSpinning(true);setError(null);
  const index=Math.floor(Math.random()*promos.length), code=promos[index].code;
  setRotation(value=>value+1440+((360-index*120-60+360-(value%360))%360));
  try{await Promise.all([apply(code),new Promise(resolve=>setTimeout(resolve,1300))]);sessionStorage.setItem('pbm.prize',code);setPrize(code);}catch(e){setError(e);}finally{setSpinning(false);}
 }
 const oven=['peppe','marga','trufa'];
 const fresh=items.find(item=>item.id===oven[tick%oven.length]);
 return <>
 <section className="hero" onPointerMove={e=>{const r=e.currentTarget.getBoundingClientRect();x.set(((e.clientX-r.left)/r.width-.5)*21);y.set(((e.clientY-r.top)/r.height-.5)*21);}} onPointerLeave={()=>{x.set(0);y.set(0);}}>
  <div className="wrap hero-grid">
   <div className="hero-content"><div className="eyebrow hero-kicker"><Flame size={17}/>{t('MASA MADRE · HORNO DE LEÑA','SOURDOUGH · WOOD-FIRED')}</div><h1>{t('La buena masa','Good dough.')}<br/><em>{t('hace lío.','Good trouble.')}</em></h1><p>{t('72 horas de paciencia, un horno que ruge y pizzas para volver a pedir.','72 hours of patience, a roaring oven, and pizza worth ordering again.')}</p><div className="choices"><Cta href="/build-your-own">{t('Armá tu pizza','Build your pizza')} <ArrowRight size={17}/></Cta><Cta href="/menu" alt>{t('Ver el menú','Explore the menu')}</Cta></div></div>
   <div className="hero-visual"><motion.div className="hero-pizza" style={{x,y}}><img src="/pizza.webp" alt={t('Pizza de pepperoni y albahaca al horno de leña','Wood-fired pepperoni and basil pizza')}/></motion.div>
   <motion.span className="float tomato" style={{x,y}}/><motion.span className="float basil" style={{x,y}}/><motion.span className="float flour" style={{x,y}}/><motion.span className="float pepperoni" style={{x,y}}/>
   <Button className="hero-wheel" onClick={()=>setWheel(true)}><Gift size={20}/>{t('Girás y ganás','Spin to win')}</Button></div>
  </div>
 </section>
 <section className="oven"><div className="wrap oven-grid"><div><Flame/><span>{t('Horno de leña','Wood-fired oven')}</span><strong>{900+(tick%3)*4}°F / {Math.round((868+(tick%3)*4)*5/9)}°C</strong></div><div><Clock3/><span>{t('Preparación estimada','Estimated prep')}</span><strong>{22+tick%4}–{30+tick%4} min</strong></div><div><Pizza/><span>{t('Recién horneada','Fresh from the oven')}</span><motion.strong key={fresh?.id} initial={{opacity:0}} animate={{opacity:1}}>{fresh?.name[locale]}</motion.strong></div><small>{t('Estado simulado','Simulated status')}</small></div></section>
 <section className="wrap section"><Reveal className="between section-head"><div><span className="eyebrow">{t('DEL HORNO A TU MESA','FROM OUR OVEN TO YOUR TABLE')}</span><h2>{t('Las más pedidas','House favorites')}</h2></div><Link href="/menu">{t('Todo el menú','Full menu')} <ArrowRight size={17}/></Link></Reveal>
  <div className="carousel" tabIndex={0} aria-label={t('Pizzas destacadas','Featured pizzas')}>{['peppe','marga','trufa','huerta'].map(id=>items.find(item=>item.id===id)).filter((item):item is Item=>Boolean(item)).map(item=><ItemCard key={item.id} item={item} featured customize={()=>setSelected(item)}/>)}</div>
 </section>
 <section className="craft section"><div className="wrap"><Reveal><span className="eyebrow">{t('EL SECRETO ESTÁ EN LA MASA','IT STARTS WITH THE DOUGH')}</span><h2>{t('72 horas valen la espera.','72 hours worth waiting for.')}</h2></Reveal><div className="grid three">{[[0,t('Masa viva','Living dough'),t('Alimentamos la masa madre y mezclamos en tandas chicas.','We feed our starter and mix each dough in small batches.')],[24,t('Fermentación lenta','Slow fermentation'),t('Dejamos que el frío desarrolle sabor y una miga ligera.','Cool temperatures build flavor and an airy crumb.')],[72,t('Directo al fuego','Straight to the fire'),t('Estiramos a mano y horneamos sobre piedra caliente.','We stretch by hand and bake directly on hot stone.')]].map(([n,title,detail])=><Reveal className="craft-step" key={n}><FermentationHours hours={Number(n)}/><h3>{title}</h3><p>{detail}</p></Reveal>)}</div></div></section>
 <Reviews/>
 {selected&&<ItemModal item={selected} close={()=>setSelected(null)}/>}
 {wheel&&<Modal title={t('Ruleta Pizzatita','Pizzatita prize wheel')} close={()=>setWheel(false)}><div className="wheel-wrap"><span aria-hidden>▼</span><motion.div className="wheel" animate={{rotate:rotation}} transition={{duration:1.3,ease:[.16,1,.3,1]}}><b>15%</b><b>🥤</b><b>🧄</b></motion.div></div><p>{t('Un giro por sesión. Tu premio se aplica al carrito.','One spin per session. Your prize is applied to your bag.')}</p>{prize?<p role="status"><strong>{prize}</strong></p>:<Button disabled={spinning} onClick={spin}>{t('Girar','Spin')}</Button>}{error!=null&&<p role="alert">{explain(error)}</p>}</Modal>}
 </>;
}
function Reviews(){
 const {t,locale,explain}=useShop();
 const [records,setRecords]=useState<(typeof reviewSeed[number]&{verified?:boolean})[]>([]);
 const [filter,setFilter]=useState('');
 const [form,setForm]=useState(false);
 const [status,setStatus]=useState('');
 useEffect(()=>{request<{reviews:typeof records}>('/api/reviews').then(v=>setRecords(v.reviews)).catch(()=>{});},[]);
 async function send(e:FormEvent<HTMLFormElement>){
  e.preventDefault();const data=new FormData(e.currentTarget);
  try{await request('/api/reviews',{author:data.get('author'),body:data.get('body'),tag:data.get('tag'),rating:Number(data.get('rating'))});setForm(false);setStatus(t('Reseña enviada a moderación.','Review submitted for moderation.'));}catch(err){setStatus(explain(err));}
 }
 return <section className="wrap section"><Reveal><span className="eyebrow">{t('DE LA COMUNIDAD','FROM THE COMMUNITY')}</span><h2>{t('Buenas migas','Good company')}</h2></Reveal><div className="choices"><Button className="chip" aria-pressed={!filter} onClick={()=>setFilter('')}>{t('Todas','All')}</Button>{Object.entries(reviewTags).map(([key,val])=><Button key={key} className="chip" aria-pressed={filter===key} onClick={()=>setFilter(key)}>{val[locale]}</Button>)}</div>
 <div className="masonry">{records.filter(r=>!filter||r.tag===filter).map(r=><article key={r.id} className="card review"><div className="stars">{Array.from({length:r.rating},(_,i)=><Star key={i} size={16} fill="currentColor"/>)}</div><p>“{r.body[locale]}”</p><b>{r.author}</b>{r.verified&&<small>{t('Reseña verificada de demostración','Verified demo review')}</small>}</article>)}</div>
 <Button className="secondary" onClick={()=>{setForm(true);setStatus('');}}>{t('Escribir reseña','Write a review')}</Button><p role="status">{status}</p>
 {form&&<Modal title={t('Tu reseña','Your review')} close={()=>setForm(false)}><form className="stack" onSubmit={send}><label>{t('Nombre','Name')}<input name="author" required minLength={2} maxLength={60}/></label><label>{t('Tema','Topic')}<select name="tag">{Object.entries(reviewTags).map(([key,value])=><option key={key} value={key}>{value[locale]}</option>)}</select></label><label>{t('Estrellas','Stars')}<select name="rating" defaultValue="5">{[5,4,3,2,1].map(n=><option key={n}>{n}</option>)}</select></label><label>{t('Reseña','Review')}<textarea name="body" required minLength={12} maxLength={800}/></label><Button>{t('Enviar','Submit')}</Button><p role="status">{status}</p></form></Modal>}
 </section>;
}
export function Menu(){
 const {items,locale,t}=useShop();
 const [category,setCategory]=useState('all');
 const [search,setSearch]=useState('');
 const [filters,setFilters]=useState<string[]>([]);
 const [selected,setSelected]=useState<Item|null>(null);
 const filtered=items.filter(item=>(category==='all'||item.category===category)&&filters.every(f=>item.tags.includes(f))&&Object.values(item.name).concat(Object.values(item.details)).join(' ').toLocaleLowerCase().includes(search.trim().toLocaleLowerCase()));
 return <><Intro badge={t('PIZZATITA BUENA MASA','PIZZATITA BUENA MASA')} title={t('Menú','The menu')}>{t('Pizzas de autor, nudos de ajo y algo dulce para el final.','Signature pizzas, garlic knots, and something sweet to finish.')}</Intro>
 <div className="wrap section menu-section"><div className="filters stack"><label>{t('Buscar en el menú','Search the menu')}<input type="search" value={search} onChange={e=>setSearch(e.target.value)} placeholder={t('Ej. albahaca','e.g. basil')}/></label><div className="choices">{Object.entries(categories).map(([key,val])=>key==='lab'?<Link className="btn chip" href="/build-your-own" key={key}>{val[locale]}</Link>:<Button key={key} className="chip" aria-pressed={key===category} onClick={()=>setCategory(key)}>{val[locale]}</Button>)}</div><div className="choices">{Object.entries(tags).map(([key,val])=><Button key={key} className="chip tag" aria-pressed={filters.includes(key)} onClick={()=>setFilters(old=>old.includes(key)?old.filter(x=>x!==key):[...old,key])}>{val[locale]}</Button>)}</div></div>
 <div className="grid three">{filtered.map(item=><ItemCard key={item.id} item={item} customize={()=>setSelected(item)}/>)}</div>{!filtered.length&&<p>{t('No hay resultados para esta búsqueda.','No items match your search.')}</p>}{selected&&<ItemModal item={selected} close={()=>setSelected(null)}/>}</div></>;
}
const garnish:Record<string,string>={pepperoni:'🔴',bacon:'🥓',mushrooms:'🍄',basil:'🌿',jalapeno:'🌶️',onions:'🧅'};
export function Lab(){
 const {t,locale,add,format,items}=useShop();
 const [line,set]=useState<Line>({id:'custom',quantity:1,size:'large',crust:'classic',sauce:'red',cheese:'mozzarella',toppings:[]});
 const [edit,setEdit]=useState('');
 const toppings=line.toppings??[];
 const metrics=[[t('Umami','Savory'),36+toppings.length*9],[t('Picante','Spicy'),toppings.includes('jalapeno')?86:toppings.includes('pepperoni')?43:5],[t('Crocante','Crunch'),30+toppings.length*8],[t('Queso','Cheesy'),line.cheese==='none'?0:line.crust==='stuffed'?95:63]];
 const selections=[['size',t('Tamaño','Size')],['crust',t('Masa','Crust')],['sauce',t('Salsa','Sauce')],['cheese',t('Queso','Cheese')]] as const;
 const cal=Math.round((550+(line.cheese==='none'?0:210)+(line.crust==='stuffed'?200:0)+toppings.length*45)*(line.size==='party'?1.65:line.size==='personal'?.55:1));
 return <><Intro badge={t('LABORATORIO DE PIZZA','PIZZA LAB')} title={t('Tu pizza, tus reglas.','Your pizza, your rules.')}>{t('Elegí cada ingrediente y poné nombre a tu creación.','Choose every ingredient and give your creation a name.')}</Intro><section className="wrap section split">
 <div className="lab-visual card"><div className={'pizza-model crust-'+line.crust}><div className={'sauce-'+line.sauce}/><div className={'cheese-'+line.cheese}/>{toppings.flatMap((key,j)=>[0,1,2,3].map(i=>{const angle=(j*61+i*89)*Math.PI/180;return <motion.span key={key+i} style={{left:50+Math.cos(angle)*(17+(j%3)*8)+'%',top:50+Math.sin(angle)*(17+(j%3)*8)+'%'}} initial={{opacity:0,scale:1.8,y:-22}} animate={{opacity:1,scale:1,y:0}} transition={{type:'spring',bounce:.52}}>{garnish[key]}</motion.span>;}))}</div><div className="meters">{metrics.map(([label,value])=><label key={label}>{label}<meter min={0} max={100} value={Number(value)}/></label>)}</div></div>
 <form className="stack card form" onSubmit={e=>{e.preventDefault();add({...line,name:edit.trim()||undefined});}}><div className="grid two">{selections.map(([key,label])=><Options key={key} label={label} entries={options[key]} value={line[key]??''} change={value=>set({...line,[key]:value})}/>)}</div>
 <fieldset><legend>{t('Carnes y vegetales','Meats & vegetables')}</legend><div className="choices">{Object.entries(options.topping).map(([key,name])=><Button type="button" key={key} className="chip" aria-pressed={toppings.includes(key as typeof toppings[number])} onClick={()=>{const k=key as typeof toppings[number];set({...line,toppings:toppings.includes(k)?toppings.filter(x=>x!==k):[...toppings,k]});}}>{name[locale]}</Button>)}</div></fieldset>
 <label>{t('Nombre de tu pizza','Name your pizza')}<input value={edit} maxLength={48} onChange={e=>setEdit(e.target.value)} placeholder={t('La fugazza de mi vida','My masterpiece')}/></label><p>{cal} kcal · {t('estimación por pizza','estimate per pizza')}</p><Button>{t('Agregar al carrito','Add to bag')} · {format(unit(line,items)??0)}</Button></form>
 </section></>;
}
export function Deals(){
 const {t,locale,items,add,format,apply,explain}=useShop();
 const [choice,setChoice]=useState('');
 const [picks,setPicks]=useState<string[]>([]);
 const [spend,setSpend]=useState(30);
 const [notice,setNotice]=useState('');
 const [celebration,setCelebration]=useState({code:'',count:0});
 const bundle=bundles.find(b=>b.id===choice);
 const slots=bundle?[...Array<string>(bundle.pizza).fill('pizza'),...Array<string>(bundle.side).fill('side'),...Array<string>(bundle.drink).fill('drink')]:[];
 const step=picks.length;
 return <><Intro badge={t('COMPARTÍ LA MESA','SHARE THE TABLE')} title={t('Promos y combos','Deals & bundles')}>{t('Armá el combo para tu mesa y calculá tus puntos.','Build a bundle for your table and calculate your points.')}</Intro>
 <section className="wrap section"><div className="grid three">{bundles.map(b=><article className="card form stack" key={b.id}><h2>{b.name[locale]}</h2><p>{b.pizza} × {t('pizza','pizza')} · {b.side} × {t('acompañamiento','side')} · {b.drink} × {t('bebida','drink')}</p><Button onClick={()=>{setChoice(b.id);setPicks([]);}}>{t('Armar combo','Build bundle')} · {format(b.price)}</Button></article>)}</div>
 <div className="split section"><div className="card form stack"><Sparkles/><h2>{t('Club de las Porciones','Slice Rewards')}</h2><label>{t('Gasto por pedido','Order spend')} · {format(spend*100)}<input type="range" min={5} max={150} value={spend} onChange={e=>setSpend(+e.target.value)}/></label><p>{spend} {t('puntos · 50 para una soda, 100 para una pizza personal.','points · 50 earns a soda, 100 earns a personal pizza.')}</p><progress max={100} value={spend}/></div>
 <div className="card form stack"><Gift/><h2>{t('Cupones','Coupons')}</h2>{promos.map(p=><div key={p.code} className="between coupon">{celebration.code===p.code&&<div key={celebration.count} className="confetti" aria-hidden>{Array.from({length:9},(_,i)=><motion.i key={i} initial={{x:0,y:0,opacity:1}} animate={{x:(i-4)*14,y:-24-(i%4)*13,opacity:0,rotate:90+i*36}} transition={{duration:.62}}/>)}</div>}<b>{p.percent?p.percent+'%':items.find(i=>i.id===p.gift)?.name[locale]}</b><Button className="chip" onClick={async()=>{try{await apply(p.code);setCelebration(old=>({code:p.code,count:old.count+1}));try{await navigator.clipboard.writeText(p.code);setNotice(t('Copiado y aplicado: ','Copied and applied: ')+p.code);}catch{setNotice(t('Aplicado: ','Applied: ')+p.code);}}catch(e){setNotice(explain(e));}}}>{p.code}</Button></div>)}<p role="status">{notice}</p></div></div>
 </section>{bundle&&<Modal title={bundle.name[locale]} close={()=>setChoice('')}><div className="stack"><p>{step}/{slots.length} · {t('Selecciones','Selections')}</p><ul>{picks.map((id,i)=><li key={i}>{items.find(x=>x.id===id)?.name[locale]}</li>)}</ul>{step<slots.length?<><b>{categories[slots[step] as keyof typeof categories][locale]}</b><div className="choices">{items.filter(i=>i.category===slots[step]).map(i=><Button className="chip" key={i.id} onClick={()=>setPicks([...picks,i.id])}>{i.name[locale]}</Button>)}</div></>:<Button onClick={()=>{setChoice('');add({id:bundle.id,quantity:1,picks});}}>{t('Agregar combo','Add bundle')} · {format(bundle.price)}</Button>}{step>0&&<Button className="secondary" onClick={()=>setPicks(picks.slice(0,-1))}>{t('Cambiar última selección','Change last selection')}</Button>}</div></Modal>}</>;
}
const sourcing=[{name:local('Tomate San Marzano','San Marzano tomatoes'),text:local('Dulces, de pulpa firme y con poca semilla. Los trituramos a mano.','Sweet, firm-fleshed tomatoes with few seeds. We crush them by hand.')},{name:local('Harina italiana 00','Italian 00 flour'),text:local('La molienda fina nos permite estirar la masa sin perder sus burbujas.','A fine grind lets us stretch the dough while keeping its bubbles.')},{name:local('Mozzarella estacionada','Aged mozzarella'),text:local('Usamos un queso con menos humedad para que se dore sobre la piedra.','Lower-moisture cheese browns beautifully in our stone oven.')}];
export function About(){
 const {t,locale}=useShop();
 const [active,setActive]=useState(0);
 const [branch,setBranch]=useState(stores[0].id);
 const [zip,setZip]=useState('');
 const [hour,setHour]=useState<number|null>(null);
 useEffect(()=>{const check=()=>setHour(Number(new Intl.DateTimeFormat('en-US',{hour:'numeric',hourCycle:'h23',timeZone:'America/New_York'}).format(new Date())));check();const timer=setInterval(check,60000);return()=>clearInterval(timer);},[]);
 const store=stores.find(s=>s.id===branch)!;
 return <><Intro badge={t('NUESTRA HISTORIA','OUR STORY')} title={t('Todo empieza con buena masa.','It starts with good dough.')}>{t('Pizzatita imaginó una pizzería de barrio donde el horno marca el ritmo y siempre hay lugar para una porción más.','Pizzatita imagines a neighborhood pizzeria where the oven sets the pace and there’s always room for one more slice.')}</Intro>
 <section className="wrap section split"><div className="card form stack"><h2>{t('El origen de cada porción','Where each slice starts')}</h2><div className="choices">{sourcing.map((item,i)=><Button className="chip" key={i} aria-pressed={i===active} onClick={()=>setActive(i)}>{item.name[locale]}</Button>)}</div><p>{sourcing[active].text[locale]}</p></div>
 <div className="card form stack"><h2>{t('¿Llegamos a tu barrio?','Do we deliver to you?')}</h2><Options label={t('Local','Location')} entries={Object.fromEntries(stores.map(s=>[s.id,s.name])) as Record<string,I18n>} value={branch} change={setBranch}/><label>{t('Código postal','ZIP code')}<input inputMode="numeric" maxLength={5} value={zip} onChange={e=>setZip(e.target.value.replace(/\D/g,''))}/></label>{zip.length===5&&<p role="status">{store.zips.includes(zip)?t('Sí, te llevamos la pizza.','Yes, we deliver to you.'):t('Ese código queda fuera de la zona de este local.','That ZIP is outside this location’s zone.')}</p>}</div></section>
 <section className="wrap section"><h2>{t('Nuestros locales de demostración','Our demo locations')}</h2><div className="grid three">{stores.map(s=><article className="card form stack" key={s.id}><MapPin/><h3>{s.name[locale]}</h3><p>{s.address}</p><p>{t('Todos los días','Daily')} · 12:00–22:00 ET</p>{hour!==null&&<strong>{hour>=12&&hour<22?t('Abierto ahora','Open now'):t('Cerrado ahora','Closed now')}</strong>}<Button className="secondary" aria-pressed={branch===s.id} onClick={()=>{setBranch(s.id);document.querySelector<HTMLInputElement>('.section.split input')?.focus();}}>{t('Consultar cobertura','Check delivery')}</Button></article>)}</div></section></>;
}

