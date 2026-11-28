'use client';
import {useState,type FormEvent} from 'react';
import Link from 'next/link';
import {Send} from 'lucide-react';
import {local} from '@/lib/catalog';
import {ticketKinds,ticketSchema} from '@/lib/commerce';
import {request,useShop} from './context';
import {Button,Intro} from './ui';

const groups={delivery:local('Pedidos y entrega','Orders & delivery'),allergens:local('Alérgenos y nutrición','Allergens & nutrition'),payment:local('Pagos y promociones','Payments & promos'),feedback:local('Comentarios','Feedback'),catering:local('Catering','Catering')};
const faq=[
 {group:'delivery',q:local('¿Dónde entregan?','Where do you deliver?'),a:local('Consultá el código postal por local en Nosotros. A partir de $45, el envío es gratis.','Check the ZIP for each location on Our Story. Orders of $45 or more qualify for free delivery.'),href:'/about'},
 {group:'delivery',q:local('¿Cómo sigo mi pedido?','How can I track my order?'),a:local('Ingresá el código PBM de la confirmación en el rastreador.','Enter the PBM code from your confirmation in the order tracker.'),href:'/track-order'},
 {group:'allergens',q:local('¿Ofrecen masa sin gluten?','Do you offer gluten-free crust?'),a:local('Sí. Podés elegirla al personalizar. Se prepara en una cocina compartida con trigo, lácteos y frutos secos.','Yes. Choose it when customizing. It is prepared in a kitchen that also handles wheat, dairy and tree nuts.'),href:'/menu'},
 {group:'allergens',q:local('¿Hay opciones veganas?','Are there vegan options?'),a:local('La Huerta Rebelde y la Marinara Ajo Loco son veganas. En el laboratorio podés elegir queso vegano o prescindir de queso.','Rebel Garden and Garlic Lover’s Marinara are vegan. The Pizza Lab offers vegan cheese and cheese-free options.'),href:'/build-your-own'},
 {group:'payment',q:local('¿Cómo uso un cupón?','How do I use a promo code?'),a:local('Ingresalo en el carrito. Podés aplicar un cupón por pedido de demostración.','Enter it in your bag. You can apply one promo code per demo order.'),href:'/deals'},
 {group:'payment',q:local('¿Se procesa un pago?','Is a payment processed?'),a:local('La confirmación simula el pago y guarda un pedido de prueba.','Confirmation simulates payment and saves a demo order.'),href:'/checkout'},
 {group:'catering',q:local('¿Cómo cotizo una fiesta?','How can I get a quote for a party?'),a:local('Calculá las porciones y enviá una solicitud con la fecha y el lugar.','Estimate servings and send a request with your event date and location.'),href:'/catering'}
] as const;
function TicketForm({kind,facts,onDone}:{kind?:'catering';facts?:string;onDone?:(id:string)=>void}){
 const {t,locale,explain}=useShop();
 const [status,setStatus]=useState('');
 const [busy,setBusy]=useState(false);
 async function send(e:FormEvent<HTMLFormElement>){
  e.preventDefault();
  const form=e.currentTarget, data=new FormData(form);
  const payload={kind:kind??data.get('kind'),email:data.get('email'),message:(facts?facts+'\n':'')+String(data.get('message')),orderId:data.get('orderId')||undefined,rating:data.get('rating')?Number(data.get('rating')):undefined};
  const parsed=ticketSchema.safeParse(payload);
  if(!parsed.success){setStatus(explain(new Error('INVALID_INPUT')));return;}
  setBusy(true);setStatus('');
  try{const {ticketId}=await request<{ticketId:string}>('/api/support/tickets',parsed.data);form.reset();setStatus(t('Solicitud guardada. Referencia ','Request saved. Reference ')+ticketId);onDone?.(ticketId);}
  catch(err){setStatus(explain(err));}finally{setBusy(false);}
 }
 return <form className="stack" onSubmit={send}>
  {!kind&&<label>{t('Categoría','Category')}<select name="kind">{ticketKinds.map(k=><option key={k} value={k}>{groups[k][locale]}</option>)}</select></label>}
  <label>{t('Correo electrónico','Email address')}<input required name="email" type="email" maxLength={150}/></label>
  {!kind&&<div className="grid two"><label>{t('Código de pedido (opcional)','Order code (optional)')}<input name="orderId" maxLength={45}/></label><label>{t('Calificación (opcional)','Rating (optional)')}<select name="rating"><option value="">—</option>{[1,2,3,4,5].map(n=><option key={n} value={n}>{'★'.repeat(n)}</option>)}</select></label></div>}
  <label>{kind?t('Fecha, lugar y detalles','Date, location and details'):t('Mensaje','Message')}<textarea name="message" minLength={10} maxLength={kind?1500:1800} required rows={4}/></label>
  <Button disabled={busy}>{kind?t('Solicitar cotización','Request a quote'):t('Enviar consulta','Send inquiry')}</Button>{status&&<p role="status">{status}</p>}
 </form>;
}
export function Catering(){
 const {t}=useShop();const [guests,setGuests]=useState(25),[event,setEvent]=useState('party');
 const slices=event==='party'?3:event==='work'?2.5:2;
 const counts={pizza:Math.ceil(guests*slices/8),side:Math.ceil(guests/5),drink:Math.ceil(guests*(event==='party'?1.3:1))};
 return <><Intro badge="CATERING" title={t('Hacé lugar en la mesa.','Make room at the table.')}>{t('Calculá las porciones para tu evento y guardá una solicitud de cotización.','Estimate servings for your event and submit a quote request.')}</Intro><section className="wrap section split"><div className="card form stack"><h2>{t('Calculadora para eventos','Party calculator')}</h2><label>{t('Invitados','Guests')} · {guests}<input type="range" min="8" max="160" value={guests} onChange={e=>setGuests(+e.target.value)}/></label><label>{t('Tipo de evento','Event type')}<select value={event} onChange={e=>setEvent(e.target.value)}><option value="party">{t('Fiesta','Party')}</option><option value="work">{t('Trabajo','Work event')}</option><option value="casual">{t('Reunión informal','Casual gathering')}</option></select></label><div className="grid three counts">{[[counts.pizza,t('Pizzas','Pizzas')],[counts.side,t('Acompañamientos','Sides')],[counts.drink,t('Bebidas','Drinks')]].map(([n,label])=><div key={label}><strong>{n}</strong><span>{label}</span></div>)}</div></div><div className="card form stack"><h2>{t('Solicitá tu cotización','Request a quote')}</h2><TicketForm kind="catering" facts={JSON.stringify({event,guests,...counts})}/></div></section></>;
}
export function Chat(){
 const {t,locale}=useShop();
 const [messages,setMessages]=useState<{question:string;answer:{es:string;en:string};href?:string}[]>([]);
 const [query,setQuery]=useState('');
 const [ticket,setTicket]=useState(false);
 function answer(text:string){
  const value=text.trim();if(!value)return;
  const topic=value.toLowerCase();
  const index=/rast|track|status|estado|pbm/.test(topic)?1:/gluten|al[eé]rg|allerg/.test(topic)?2:/vegan/.test(topic)?3:/env[ií]o|deliver|zip|postal/.test(topic)?0:/promo|cup[oó]n|coupon/.test(topic)?4:/pago|payment|card/.test(topic)?5:/fiesta|evento|cater|party/.test(topic)?6:-1;
  const hit=index<0?undefined:faq.at(index);setMessages(old=>[...old,{question:value,answer:hit?.a??local('No encontré una respuesta para esa pregunta. Podés enviarnos un ticket.','I couldn’t match that question. You can open a support ticket.'),href:hit?.href}]);setQuery('');
 }
 return <div className="stack chat-content"><p>{t('Asistente de demostración. Preguntame por entregas, alérgenos o el estado de un pedido.','Demo assistant. Ask about delivery, allergens, or an order’s status.')}</p>
 <div className="choices">{[faq[0],faq[1],faq[3]].map(item=><Button className="chip" key={item.q.en} onClick={()=>answer(item.q[locale])}>{item.q[locale]}</Button>)}</div>
 <div className="chat-log" aria-live="polite">{messages.map((item,i)=><div className="stack compact" key={i}><b>{item.question}</b><p>{item.answer[locale]} {item.href&&<Link href={item.href}>{t('Ver detalles','See details')}</Link>}</p></div>)}</div>
 <form className="inline-form" onSubmit={e=>{e.preventDefault();answer(query);}}><label>{t('Tu pregunta','Your question')}<input value={query} onChange={e=>setQuery(e.target.value)} required maxLength={180}/></label><Button aria-label={t('Enviar pregunta','Send question')}><Send size={18}/></Button></form>
 <Button className="secondary" aria-expanded={ticket} onClick={()=>setTicket(!ticket)}>{t('Abrir ticket','Open a ticket')}</Button>{ticket&&<TicketForm/>}</div>;
}
export function Support(){
 const {t,locale}=useShop();
 const [search,setSearch]=useState('');
 const matches=faq.filter(item=>(item.q[locale]+' '+item.a[locale]).toLowerCase().includes(search.trim().toLowerCase()));
 return <><Intro badge={t('CENTRO DE AYUDA','HELP CENTER')} title={t('¿En qué te ayudamos?','How can we help?')}>{t('Resolvé dudas, consultá un pedido o dejá un comentario.','Find answers, check an order, or send us feedback.')}</Intro><section className="wrap section split"><div className="card form stack"><h2>{t('Preguntas frecuentes','Frequently asked questions')}</h2><label>{t('Buscar preguntas','Search questions')}<input type="search" value={search} onChange={e=>setSearch(e.target.value)}/></label>{(['delivery','allergens','payment','catering'] as const).map(group=>{const entries=matches.filter(m=>m.group===group);return entries.length>0&&<div key={group}><h3>{groups[group][locale]}</h3>{entries.map(item=><details key={item.q.en}><summary>{item.q[locale]}</summary><p>{item.a[locale]} <Link href={item.href}>{t('Ver detalles','See details')}</Link></p></details>)}</div>;})}{!matches.length&&<p>{t('No encontramos preguntas con ese término.','No questions matched that search.')}</p>}</div><div className="card form stack"><h2>{t('Contacto y comentarios','Contact & feedback')}</h2><TicketForm/></div></section><section className="wrap section"><div className="card form stack"><h2>{t('Chat de Pizzatita','Pizzatita chat')}</h2><Chat/></div></section></>;
}

