import {progress} from '@/lib/commerce';
import {db,error,handle} from '@/lib/server';
export async function GET(_req:Request,{params}:{params:Promise<{orderId:string}>}) {
 const {orderId}=await params;
 return handle(async()=>{
  const order=await db.order.findUnique({where:{id:orderId.toUpperCase()},select:{id:true,mode:true,schedule:true,totals:true,createdAt:true}});
  return order?Response.json({...order,...progress(order.createdAt,order.mode,order.schedule)}):error('ORDER_NOT_FOUND',404);
 });
}

