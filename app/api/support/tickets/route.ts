import {randomUUID} from 'node:crypto';
import {ticketSchema} from '@/lib/commerce';
import {db,withJson} from '@/lib/server';
export function POST(req:Request) {
 return withJson(req,ticketSchema,async data=>{
  const id='TKT-'+randomUUID().replaceAll('-','').slice(0,12).toUpperCase();
  await db.ticket.create({data:{...data,id}});
  return Response.json({ticketId:id},{status:201});
 });
}

