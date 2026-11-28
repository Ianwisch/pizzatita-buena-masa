import {z} from 'zod';
import {db,error,withJson} from '@/lib/server';
export function POST(req:Request) {
 return withJson(req,z.strictObject({code:z.string().trim().min(1).max(30)}),async({code})=>{
  const promo=await db.promo.findUnique({where:{code:code.toUpperCase()}});
  return promo?Response.json({promo}):error('INVALID_PROMO',404);
 });
}

