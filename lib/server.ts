import { PrismaClient } from '@prisma/client';
import { z } from 'zod';
import {type Item} from './catalog';
const runtime=globalThis as typeof globalThis & {pizzatitaDb?:PrismaClient};
export const db=runtime.pizzatitaDb??new PrismaClient();
if(process.env.NODE_ENV!=='production') runtime.pizzatitaDb=db;
export const error=(code:string,status:number)=>Response.json({error:{code}},{status});
export const menuItems=async()=>(await db.menuItem.findMany()) as Item[];
export async function withJson<T>(req:Request,schema:z.ZodType<T>,action:(data:T)=>Promise<Response>) {
 let body:unknown;
 try { body=await req.json(); } catch { return error('INVALID_JSON',400); }
 const parsed=schema.safeParse(body);
 if(!parsed.success)return Response.json({error:{code:'INVALID_INPUT',fields:parsed.error.issues.map(issue=>issue.path.join('.'))}},{status:400});
 return handle(()=>action(parsed.data));
}
export async function handle(action:()=>Promise<Response>) {
 try { return await action(); } catch (cause) { console.error(cause);return error('SERVER_ERROR',500); }
}

