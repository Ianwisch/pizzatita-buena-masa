import {z} from 'zod';
import {local,reviewTags} from '@/lib/catalog';
import {db,handle,withJson} from '@/lib/server';
export function GET() {
 return handle(async()=>Response.json({reviews:await db.review.findMany({where:{approved:true},orderBy:{createdAt:'desc'}})}));
}
export function POST(req:Request) {
 const schema=z.strictObject({author:z.string().trim().min(2).max(60),rating:z.number().int().min(1).max(5),body:z.string().trim().min(12).max(800),tag:z.enum(Object.keys(reviewTags) as [string,...string[]])});
 return withJson(req,schema,async({body,...data})=>{
  const review=await db.review.create({data:{...data,body:local(body,body)}});
  return Response.json({reviewId:review.id,status:'pending'},{status:201});
 });
}

