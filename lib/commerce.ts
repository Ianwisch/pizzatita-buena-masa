import {z} from 'zod';
import {bundles, catalog, options, promos, stores, type Item} from './catalog';
const option = <T extends Record<string,unknown>>(group:T) => z.enum(Object.keys(group) as [keyof T & string,...(keyof T & string)[]]);
export const topping = option(options.topping);
export const lineSchema = z.strictObject({
 id:z.string().max(35), quantity:z.number().int().min(1).max(20),
 size:option(options.size).optional(), crust:option(options.crust).optional(),
 sauce:option(options.sauce).optional(), cheese:option(options.cheese).optional(),
 toppings:z.array(topping).max(Object.keys(options.topping).length).refine(a=>new Set(a).size===a.length).optional(),
 drink:option(options.drink).optional(), ice:option(options.ice).optional(),
 name:z.string().trim().max(48).optional(),
 picks:z.array(z.string().max(35)).max(10).optional()
});
export type Line = z.infer<typeof lineSchema>;
type Promo = typeof promos[number];
export const pizzaChoices = {size:'large',crust:'classic',sauce:'red',cheese:'mozzarella',toppings:[]} as const;
export function unit(line:Line, items:Item[]=catalog) {
  const item=items.find(entry=>entry.id===line.id);
  const bundle=bundles.find(entry=>entry.id===line.id);
  const pizza=item?.category==='pizza'||line.id==='custom';
  const drink=item?.category==='drink';
  if ((line.size||line.crust||line.sauce||line.cheese||line.toppings?.length) && !pizza) return null;
  if ((line.drink||line.ice)&&!drink || line.name&&line.id!=='custom' || line.picks&&!bundle) return null;
  if (bundle) {
    const picks=line.picks??[];
    const order=[...Array<string>(bundle.pizza).fill('pizza'),...Array<string>(bundle.side).fill('side'),...Array<string>(bundle.drink).fill('drink')];
    if(picks.length!==order.length || !picks.every((id,index)=>items.some(it=>it.id===id&&it.category===order[index]))) return null;
    return bundle.price;
  }
  if(!pizza&&!item) return null;
  let price=item?.price??1300;
  if(pizza) {
    price += line.size==='personal'?-400:line.size==='party'?650:0;
    price += line.crust==='stuffed'?400:line.crust==='gf'?300:0;
    price += (line.toppings?.length??0)*130;
    if(line.cheese==='provolone'||line.cheese==='vegan') price+=150;
  }
  if(drink&&line.drink==='large') price+=150;
  return price;
}
export const freeAt=4500;
export function quote(lines:Line[], mode:'delivery'|'pickup', tip:number, promo?:Promo|null, items:Item[]=catalog) {
  const priced=lines.map(line=>({line,unit:unit(line,items)}));
  if(priced.some(item=>item.unit===null)) return null;
  const subtotal=priced.reduce((sum,{line,unit:price})=>sum+(price??0)*line.quantity,0);
  const discount=Math.round(subtotal*(promo?.percent??0)/100);
  const delivery=mode==='delivery'&&subtotal<freeAt?450:0;
  const tax=Math.round((subtotal-discount)*0.08875);
  return {subtotal,discount,delivery,tax,tip,total:subtotal-discount+delivery+tax+tip,gift:promo?.gift??null};
}
export const modeSchema=z.enum(['delivery','pickup']);
export const tipSchema=z.strictObject({kind:z.enum(['percent','fixed']),amount:z.number().int().min(0).max(10000)}).refine(t=>t.kind==='fixed'||[0,15,18,20].includes(t.amount));
export type Tip=z.infer<typeof tipSchema>;
export const tipCents=(subtotal:number,tip:Tip)=>tip.kind==='percent'?Math.round(subtotal*tip.amount/100):tip.amount;
export const orderSchema=z.strictObject({
 lines:z.array(lineSchema).min(1).max(40), mode:modeSchema, promo:z.string().trim().max(30).optional(),
 tip:tipSchema, store:z.enum(stores.map(s=>s.id) as [string,...string[]]),
 schedule:z.enum(['asap','60','120']), payment:z.literal('demo'),
 contact:z.strictObject({name:z.string().trim().min(2).max(80),email:z.email().max(150),address:z.string().trim().max(150).optional(),zip:z.string().regex(/^\d{5}$/).optional()})
});
export const ticketKinds=['delivery','allergens','payment','feedback','catering'] as const;
export const ticketSchema=z.strictObject({kind:z.enum(ticketKinds),email:z.email().max(150),message:z.string().trim().min(10).max(1800),orderId:z.string().trim().max(45).optional(),rating:z.number().int().min(1).max(5).optional()});
export const stages=[
 {es:'Pedido recibido',en:'Order received'},{es:'Estirando la masa',en:'Dough tossed'},{es:'Al horno de leña',en:'In the wood-fired oven'},{es:'Último control',en:'Quality check'},{es:'En camino',en:'Out for delivery'},{es:'Entregado',en:'Delivered'}
];
export function progress(createdAt:Date, mode:string, schedule:string) {
 const elapsed=Math.round((Date.now()-createdAt.getTime())/1000);
 const wait=schedule==='asap'?0:Number(schedule)*60-180;
 const stage=Math.min(5,Math.floor(Math.max(0,elapsed-wait)/30));
 return {stage,remaining:Math.max(0,wait+150-elapsed),label:mode==='pickup'&&stage>=4?(stage===4?{es:'Listo para retirar',en:'Ready for pickup'}:{es:'Retirado',en:'Picked up'}):stages[stage]};
}

