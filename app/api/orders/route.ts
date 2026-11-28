import {randomUUID} from 'node:crypto';
import {orderSchema,quote,tipCents} from '@/lib/commerce';
import {db,error,menuItems,withJson} from '@/lib/server';
export function POST(req:Request) {
 return withJson(req,orderSchema,async({lines,mode,store,schedule,contact,promo,tip})=>{
  const [items,branch,coupon]=await Promise.all([menuItems(),db.store.findUnique({where:{id:store}}),promo?db.promo.findUnique({where:{code:promo.toUpperCase()}}):null]);
  if(!branch)return error('INVALID_STORE',400);
  if(mode==='delivery'&&(!contact.address||contact.address.length<5||!contact.zip||!(branch.zips as string[]).includes(contact.zip)))return error('OUTSIDE_DELIVERY_ZONE',400);
  if(promo&&!coupon)return error('INVALID_PROMO',400);
  const base=quote(lines,mode,0,coupon,items);
  if(!base)return error('INVALID_CART',400);
  const totals=quote(lines,mode,tipCents(base.subtotal,tip),coupon,items)!;
  const id='PBM-'+randomUUID().replaceAll('-','').slice(0,16).toUpperCase();
  await db.order.create({data:{id,items:lines,mode,store,schedule,contact,totals}});
  return Response.json({orderId:id,totals},{status:201});
 });
}

