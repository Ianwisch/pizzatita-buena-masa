'use client';
import {createContext,useContext,useEffect,useState,type ReactNode} from 'react';
import {catalog, bundles, money, type Item, type Locale} from '@/lib/catalog';
import {lineSchema,quote,tipCents,tipSchema,type Line,type Tip} from '@/lib/commerce';

type Coupon={code:string;percent:number;gift:string|null};
type Mode='delivery'|'pickup';
export async function request<T>(url:string,data?:unknown):Promise<T>{
 const res=await fetch(url,data===undefined?{cache:'no-store'}:{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)});
 const json=await res.json();
 if(!res.ok)throw new Error(json.error?.code??'SERVER_ERROR');
 return json as T;
}
const copyErrors:Record<string,[string,string]>={
 INVALID_INPUT:['Revisá los datos e intentá de nuevo.','Check your details and try again.'],
 INVALID_PROMO:['Ese código no está disponible.','That code is unavailable.'],
 OUTSIDE_DELIVERY_ZONE:['Revisá la dirección y el código postal para este local.','Check the address and ZIP code for this location.'],
 ORDER_NOT_FOUND:['No encontramos ese pedido.','We couldn’t find that order.'],
 INVALID_CART:['Revisá los artículos del carrito.','Review the items in your cart.'],
 SERVER_ERROR:['No pudimos conectar. Intentá nuevamente.','Connection failed. Please try again.']
};
const keyOf=(line:Line)=>JSON.stringify({...line,quantity:1},Object.keys(line).sort());
function useShopState(){
 const [locale,setLocale]=useState<Locale>('es');
 const [lines,setLines]=useState<Line[]>([]);
 const [coupon,setCoupon]=useState<Coupon|null>(null);
 const [tip,setTip]=useState<Tip>({kind:'percent',amount:0});
 const [mode,setMode]=useState<Mode>('delivery');
 const [cart,setCart]=useState(false);
 const [items,setItems]=useState<Item[]>(catalog);
 const [ready,setReady]=useState(false);
 useEffect(()=>{
  try {
   setLocale(localStorage.getItem('pbm.lang')==='en'?'en':'es');
   const draft=JSON.parse(localStorage.getItem('pbm.cart')??'null');
   if(draft){
    const parsed=lineSchema.array().max(40).safeParse(draft.lines);
    if(parsed.success)setLines(parsed.data);
    if(draft.mode==='pickup')setMode('pickup');
    const savedTip=tipSchema.safeParse(draft.tip);
    if(savedTip.success)setTip(savedTip.data);
    if(draft.coupon?.code)request<{promo:Coupon}>('/api/promos/validate',{code:draft.coupon.code}).then(v=>setCoupon(v.promo)).catch(()=>{});
   }
  }catch{}
  setReady(true);
  request<{items:Item[]}>('/api/menu').then(data=>{if(data.items.length)setItems(data.items);}).catch(()=>{});
 },[]);
 useEffect(()=>{
  if(!ready)return;
  document.documentElement.lang=locale;
  try {
   localStorage.setItem('pbm.lang',locale);
   localStorage.setItem('pbm.cart',JSON.stringify({lines,coupon,mode,tip}));
  }catch{}
 },[ready,locale,lines,coupon,mode,tip]);
 const t=(es:string,en:string)=>locale==='es'?es:en;
 const prices=quote(lines,mode,0,coupon,items);
 const totals=quote(lines,mode,tipCents(prices?.subtotal??0,tip),coupon,items);
 return {locale,setLocale,t,lines,coupon,tip,setTip,mode,setMode,cart,setCart,items,totals,ready,
  format:(cents:number)=>money(cents,locale),
  explain:(e:unknown)=>{const pair=copyErrors[e instanceof Error?e.message:'']??copyErrors.SERVER_ERROR;return t(...pair);},
  setQuantity:(i:number,delta:number)=>setLines(old=>old.map((l,j)=>i===j?{...l,quantity:Math.min(20,l.quantity+delta)}:l).filter(l=>l.quantity>0)),
  add:(line:Line)=>{setLines(old=>{
    const i=old.findIndex(x=>keyOf(x)===keyOf(line));
    if(i<0)return old.length>=40?old:[...old,line];
    return old.map((x,j)=>i===j?{...x,quantity:Math.min(20,x.quantity+line.quantity)}:x);
  });setCart(true);},
  name:(line:Line)=>line.name||items.find(x=>x.id===line.id)?.name[locale]||bundles.find(x=>x.id===line.id)?.name[locale]||t('Tu Pizzatita','Your Pizzatita'),
  apply:async(code:string)=>{const {promo}=await request<{promo:Coupon}>('/api/promos/validate',{code});setCoupon(promo);return promo;},
  removeCoupon:()=>setCoupon(null),
  clear:()=>{setLines([]);setCoupon(null);setTip({kind:'percent',amount:0});setCart(false);}
 };
}
const Shop=createContext<ReturnType<typeof useShopState>|null>(null);
export function ShopProvider({children}:{children:ReactNode}){return <Shop.Provider value={useShopState()}>{children}</Shop.Provider>;}
export function useShop(){const value=useContext(Shop);if(!value)throw new Error('Shop provider missing');return value;}

