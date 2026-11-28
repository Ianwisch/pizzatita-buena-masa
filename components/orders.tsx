'use client';
import {useEffect,useRef,useState,type FormEvent} from 'react';
import Link from 'next/link';
import {useRouter} from 'next/navigation';
import {motion} from 'framer-motion';
import {Check,Minus,Plus,ShoppingBag} from 'lucide-react';
import {options,stores,type I18n} from '@/lib/catalog';
import {freeAt,orderSchema,stages,unit,type Line} from '@/lib/commerce';
import {request,useShop} from './context';
import {Button,Intro,Modal,Options} from './ui';

function Summary(){
 const {totals,t,format,items,locale,lines}=useShop();
 if(!totals||!lines.length)return null;
 const rows=[[t('Subtotal','Subtotal'),totals.subtotal],[t('Descuento','Discount'),-totals.discount],[t('Envío','Delivery'),totals.delivery],[t('Impuestos','Tax'),totals.tax],[t('Propina','Tip'),totals.tip]] as const;
 return <div className="totals">{rows.map(([label,amount])=><div className="between" key={label}><span>{label}</span><b>{format(amount)}</b></div>)}{totals.gift&&<div className="between"><span>{t('Regalo','Gift')} · {items.find(i=>i.id===totals.gift)?.name[locale]}</span><b>{format(0)}</b></div>}<div className="between grand"><strong>Total</strong><strong>{format(totals.total)}</strong></div></div>;
}
function Details({line}:{line:Line}){
 const {locale,items}=useShop();
 const picks=line.picks?.map(id=>items.find(i=>i.id===id)?.name[locale])??[];
 const labels=[line.size&&options.size[line.size][locale],line.crust&&options.crust[line.crust][locale],line.sauce&&options.sauce[line.sauce][locale],line.cheese&&options.cheese[line.cheese][locale],line.drink&&options.drink[line.drink][locale],line.ice&&options.ice[line.ice][locale],...(line.toppings??[]).map(k=>options.topping[k][locale]),...picks];
 return <small>{labels.filter(Boolean).join(' · ')}</small>;
}
export function Cart(){
 const {lines,items,name,setQuantity,format,t,totals,setCart,coupon,apply,removeCoupon,tip,setTip,mode,setMode,explain}=useShop();
 const [code,setCode]=useState('');
 const [status,setStatus]=useState('');
 const [custom,setCustom]=useState(tip.kind==='fixed');
 const [busy,setBusy]=useState(false);
 async function validate(e:FormEvent){
  e.preventDefault();setBusy(true);
  try{await apply(code);setStatus(t('Cupón aplicado.','Coupon applied.'));setCode('');}catch(err){setStatus(explain(err));}finally{setBusy(false);}
 }
 const subtotal=totals?.subtotal??0;
 const remaining=Math.max(0,freeAt-subtotal);
 return <Modal title={t('Tu carrito','Your bag')} close={()=>setCart(false)} side><div className="stack cart-body">
 {!lines.length?<div className="empty"><ShoppingBag size={36}/><p>{t('Tu carrito todavía está vacío.','Your bag is empty.')}</p><Link className="btn" href="/menu" onClick={()=>setCart(false)}>{t('Ver el menú','Explore the menu')}</Link></div>:<>
 <ul className="cart-lines">{lines.map((line,i)=><li key={i}><div><b>{name(line)}</b><Details line={line}/><span>{format((unit(line,items)??0)*line.quantity)}</span></div><div className="stepper"><button className="icon" aria-label={t('Quitar una unidad','Remove one')} onClick={()=>setQuantity(i,-1)}><Minus size={15}/></button><span>{line.quantity}</span><button className="icon" aria-label={t('Sumar una unidad','Add one')} disabled={line.quantity>=20} onClick={()=>setQuantity(i,1)}><Plus size={15}/></button></div></li>)}</ul>
 <div className="choices"><Button className="chip" aria-pressed={mode==='delivery'} onClick={()=>setMode('delivery')}>{t('Envío','Delivery')}</Button><Button className="chip" aria-pressed={mode==='pickup'} onClick={()=>setMode('pickup')}>{t('Retiro','Pickup')}</Button></div>
 {mode==='delivery'&&<div><p>{remaining?t('Te faltan ','You’re ')+format(remaining)+t(' para el envío gratis.',' away from free delivery.'):t('¡Tenés envío gratis!','You unlocked free delivery!')}</p><progress max={freeAt} value={subtotal}/></div>}
 <form className="inline-form" onSubmit={validate}><label>{t('Cupón','Promo code')}<input value={code} onChange={e=>setCode(e.target.value)} maxLength={30} required/></label><Button disabled={busy}>{t('Aplicar','Apply')}</Button></form>
 {coupon&&<div className="between"><strong>{coupon.code}</strong><button className="bare" onClick={()=>{removeCoupon();setStatus('');}}>{t('Quitar','Remove')}</button></div>}{status&&<p role="status">{status}</p>}
 <fieldset><legend>{t('Propina','Tip')}</legend><div className="choices">{[0,15,18,20].map(percent=><Button className="chip" aria-pressed={!custom&&tip.amount===percent} key={percent} onClick={()=>{setCustom(false);setTip({kind:'percent',amount:percent});}}>{percent}%</Button>)}<Button className="chip" aria-pressed={custom} onClick={()=>{setCustom(true);setTip({kind:'fixed',amount:0});}}>{t('Otro monto','Custom')}</Button></div>{custom&&<label>{t('Propina en USD','Tip in USD')}<input type="number" min="0" max="100" step=".01" value={tip.amount/100} onChange={e=>setTip({kind:'fixed',amount:Math.round(Math.max(0,Math.min(100,+e.target.value))*100)})}/></label>}</fieldset>
 <Summary/><Link className="btn" href="/checkout" onClick={()=>setCart(false)}>{t('Finalizar pedido','Checkout')}</Link></>}
 </div></Modal>;
}
export function Checkout(){
 const shop=useShop();
 const {t,locale,mode,setMode,lines,tip,coupon,clear,explain,ready}=shop;
 const router=useRouter();
 const [step,setStep]=useState(0);
 const [store,setStore]=useState(stores[0].id);
 const [schedule,setSchedule]=useState('asap');
 const [contact,setContact]=useState({name:'',email:'',address:'',zip:''});
 const [status,setStatus]=useState('');
 const [sending,setSending]=useState(false);
 const lock=useRef(false);
 const candidate={lines,mode,tip,store,schedule,promo:coupon?.code,payment:'demo',contact:{name:contact.name,email:contact.email,...(mode==='delivery'?{address:contact.address,zip:contact.zip}:{})}};
 if(!ready) return <Intro badge={t('PIZZATITA','PIZZATITA')} title={t('Finalizar pedido','Checkout')}/>;
 if(!lines.length&&!sending)return <><Intro badge={t('PIZZATITA','PIZZATITA')} title={t('Tu carrito está vacío','Your bag is empty')}/><div className="wrap section"><Link href="/menu" className="btn">{t('Ver el menú','Explore the menu')}</Link></div></>;
 async function submit(e:FormEvent){
  e.preventDefault();setStatus('');
  if(lock.current)return;
  if(step===0){setStep(1);return;}
  if(step===1){
   if(mode==='delivery'&&!stores.find(s=>s.id===store)?.zips.includes(contact.zip)){setStatus(explain(new Error('OUTSIDE_DELIVERY_ZONE')));return;}
   if(!orderSchema.safeParse(candidate).success){setStatus(explain(new Error('INVALID_INPUT')));return;}
   setStep(2);return;
  }
  lock.current=true;setSending(true);
  try{
   const {orderId}=await request<{orderId:string}>('/api/orders',candidate);
   try{localStorage.setItem('pbm.order',orderId);}catch{}
   clear();router.push('/track-order/'+orderId);
  }catch(err){lock.current=false;setSending(false);setStatus(explain(err));}
 }
 return <><Intro badge={t('ÚLTIMOS PASOS','ALMOST THERE')} title={t('Finalizar pedido','Checkout')}>{t('Elegí cómo recibir tu pizza y confirmá el pedido de demostración.','Choose how to get your pizza and confirm the demo order.')}</Intro><section className="wrap section split">
 <form className="card form stack" onSubmit={submit}>
  <ol className="checkout-steps">{[t('Entrega','Fulfillment'),t('Datos','Details'),t('Confirmación','Review')].map((label,i)=><li key={label} aria-current={step===i?'step':undefined}>{i+1}. {label}</li>)}</ol>
  {step===0&&<><fieldset><legend>{t('¿Cómo lo recibís?','How will you get your order?')}</legend><div className="choices"><Button type="button" className="chip" aria-pressed={mode==='delivery'} onClick={()=>setMode('delivery')}>{t('Envío','Delivery')}</Button><Button type="button" className="chip" aria-pressed={mode==='pickup'} onClick={()=>setMode('pickup')}>{t('Retiro','Pickup')}</Button></div></fieldset><Options label={t('Local','Location')} value={store} change={setStore} entries={Object.fromEntries(stores.map(s=>[s.id,s.name])) as Record<string,I18n>}/><p>{stores.find(s=>s.id===store)?.address}</p><label>{t('Horario','Time slot')}<select value={schedule} onChange={e=>setSchedule(e.target.value)}><option value="asap">{t('Lo antes posible','As soon as possible')}</option><option value="60">{t('En 60 minutos','In 60 minutes')}</option><option value="120">{t('En 120 minutos','In 120 minutes')}</option></select></label></>}
  {step===1&&<>{([['name',t('Nombre','Name'),'text'],['email',t('Correo','Email'),'email'],...(mode==='delivery'?[['address',t('Calle y número','Street address'),'text'],['zip',t('Código postal','ZIP code'),'text']]:[])] as [keyof typeof contact,string,string][]).map(([key,label,type])=><label key={key}>{label}<input required type={type} inputMode={key==='zip'?'numeric':undefined} pattern={key==='zip'?'[0-9]{5}':undefined} minLength={key==='name'?2:key==='address'?5:undefined} maxLength={key==='zip'?5:key==='name'?80:150} value={contact[key]} onChange={e=>setContact({...contact,[key]:e.target.value})}/></label>)}{mode==='delivery'&&<small>{t('Códigos postales de demostración','Demo ZIP codes')} · {stores.find(s=>s.id===store)?.zips.join(', ')}</small>}</>}
  {step===2&&<><h2>{t('Pago simulado','Simulated payment')}</h2><p>{contact.name} · {stores.find(s=>s.id===store)?.name[locale]}</p>{mode==='delivery'&&<p>{contact.address}, {contact.zip}</p>}<p>{t('La confirmación crea un pedido de prueba. No se solicitan datos de tarjeta ni se cobra.','Confirmation creates a demo order. No card details or charges are required.')}</p></>}
  <div className="choices">{step>0&&<Button type="button" className="secondary" disabled={sending} onClick={()=>{setStep(step-1);setStatus('');}}>{t('Atrás','Back')}</Button>}<Button disabled={sending}>{step===2?(sending?t('Enviando…','Submitting…'):t('Confirmar pedido','Confirm order')):t('Continuar','Continue')}</Button></div>{status&&<p role="alert">{status}</p>}
 </form>
 <aside className="card form stack"><h2>{t('Resumen','Order summary')}</h2>{lines.map((line,i)=><div key={i} className="stack compact"><b>{line.quantity} × {shop.name(line)}</b><Details line={line}/></div>)}<Summary/></aside></section></>;
}
export function Tracker({id}:{id?:string}){
 const {t,locale,explain}=useShop();
 const router=useRouter();
 const [search,setSearch]=useState('');
 const [order,setOrder]=useState<{stage:number;remaining:number;label:I18n;mode:string}|null>(null);
 const [failure,setFailure]=useState<unknown>(null);
 useEffect(()=>{if(!id){try{setSearch(localStorage.getItem('pbm.order')??'');}catch{}return;}let canceled=false;
  async function update(){try{const result=await request<NonNullable<typeof order>>('/api/orders/'+encodeURIComponent(id!));if(!canceled){setOrder(result);setFailure(null);}}catch(e){if(!canceled)setFailure(e);}}
  update();const timer=setInterval(update,3000);return()=>{canceled=true;clearInterval(timer);};
 },[id]);
 const minutes=Math.floor((order?.remaining??0)/60);
 const seconds=((order?.remaining??0)%60).toString().padStart(2,'0');
 return <><Intro badge={t('DEL HORNO A VOS','FROM THE OVEN TO YOU')} title={t('Rastreá tu pedido','Track your order')}>{id??t('Ingresá el código de confirmación.','Enter your confirmation code.')}</Intro><section className="wrap section">
 <form className="inline-form tracker-search" onSubmit={e=>{e.preventDefault();if(search.trim())router.push('/track-order/'+encodeURIComponent(search.trim().toUpperCase()));}}><label>{t('Código de pedido','Order code')}<input required maxLength={45} value={search} onChange={e=>setSearch(e.target.value)} placeholder="PBM-…"/></label><Button>{t('Buscar','Find order')}</Button></form>
 {failure!=null&&<p role="alert">{explain(failure)}</p>}
 {id&&!order&&failure==null&&<p role="status">{t('Buscando el pedido…','Finding your order…')}</p>}
 {order&&<div className="card form stack tracker"><div className="between"><h2>{order.label[locale]}</h2><b>{minutes}:{seconds}</b></div><p>{t('Tiempo estimado de demostración','Estimated demo time')}</p><progress max={5} value={order.stage}/><ol>{stages.map((label,i)=><motion.li key={i} animate={{opacity:i<=order.stage?1:.55}} aria-current={i===order.stage?'step':undefined}><span>{i<=order.stage?<Check size={18}/>:i+1}</span>{order.mode==='pickup'&&i>=4?(i===4?t('Listo para retirar','Ready for pickup'):t('Retirado','Picked up')):label[locale]}</motion.li>)}</ol></div>}
 </section></>;
}

