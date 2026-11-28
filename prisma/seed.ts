import { PrismaClient } from '@prisma/client';
import { catalog, promos, reviewSeed, stores } from '../lib/catalog';
const db = new PrismaClient();
async function seed() {
  await db.$transaction([
    ...catalog.map(item => db.menuItem.upsert({where:{id:item.id},create:item,update:item})),
    ...promos.map(promo => db.promo.upsert({where:{code:promo.code},create:promo,update:promo})),
    ...stores.map(store => db.store.upsert({where:{id:store.id},create:store,update:store})),
    ...reviewSeed.map(review => {
      const data = {...review,approved:true,verified:true};
      return db.review.upsert({where:{id:review.id},create:data,update:data});
    }),
  ]);
}
seed().catch(error => {console.error(error);process.exitCode=1;}).finally(() => db.$disconnect());

