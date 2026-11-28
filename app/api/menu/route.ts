import {categories, options, tags, bundles} from '@/lib/catalog';
import {db,handle,menuItems} from '@/lib/server';
export async function GET() {
 return handle(async()=>Response.json({categories,options,tags,bundles,items:await menuItems(),stores:await db.store.findMany()}));
}

