import assert from 'node:assert/strict';
const base=process.env.APP_URL??'http://localhost:3000';
async function call(path,data,status=200){
 const res=await fetch(base+path,data===undefined?undefined:{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)});
 const json=await res.json();
 assert.equal(res.status,status,JSON.stringify(json));
 return json;
}
const menu=await call('/api/menu');
assert.equal(menu.items.length,28);
assert.equal(menu.items.filter(i=>i.category==='pizza').length,12);
assert(menu.items.every(i=>i.name.es&&i.name.en&&i.details.es&&i.details.en));
const promo=await call('/api/promos/validate',{code:'buenamasa15'});
assert.equal(promo.promo.percent,15);
await call('/api/promos/validate',{code:'does-not-exist'},404);
const sample={lines:[{id:'peppe',quantity:2,size:'party',toppings:['basil']},{id:'custom',quantity:1,name:'Smoke test',cheese:'vegan'}],mode:'delivery',tip:{kind:'percent',amount:15},store:'centro',schedule:'asap',payment:'demo',contact:{name:'QA Demo',email:'qa@example.com',address:'1 Test Street',zip:'11201'},promo:'BUENAMASA15'};
const bad=await call('/api/orders',{...sample,contact:{...sample.contact,zip:'00000'}},400);
assert.equal(bad.error.code,'OUTSIDE_DELIVERY_ZONE');
await call('/api/orders',{...sample,lines:[{id:'unknown',quantity:1}]},400);
await call('/api/orders',{...sample,lines:[{id:'duo',quantity:1,picks:['peppe','knots','water','marga']}]},400);
const {orderId,totals}=await call('/api/orders',sample,201);
assert.match(orderId,/^PBM-[A-F0-9]{16}$/);
assert.deepEqual(totals,{subtotal:6710,discount:1007,delivery:0,tax:506,tip:1007,total:7216,gift:null});
const tracking=await call('/api/orders/'+orderId);
assert.equal(tracking.stage,0);
assert(!('contact' in tracking));
await call('/api/orders/PBM-NOTFOUND',undefined,404);
const pickup=await call('/api/orders',{...sample,contact:{name:sample.contact.name,email:sample.contact.email},mode:'pickup',promo:'SODAGRATIS',lines:[{id:'duo',quantity:1,picks:['marga','knots','cola','water']}]},201);
assert.equal(pickup.totals.gift,'orange');
assert.equal(pickup.totals.delivery,0);
const extraToppings = ['olives','tomatoes','peppers','pineapple','prosciutto','arugula','feta','corn'];
const customized = await call('/api/orders', {
 ...sample, promo:undefined,
 lines:[{id:'custom',quantity:1,toppings:extraToppings}]
},201);
assert.equal(customized.totals.subtotal,1300+extraToppings.length*130);
for(const kind of ['feedback','catering']){
 const {ticketId}=await call('/api/support/tickets',{kind,email:'qa@example.com',message:'Demo submission from the API smoke test.',orderId},201);
 assert.match(ticketId,/^TKT-[A-F0-9]{12}$/);
}
const approvedBefore=await call('/api/reviews');
const submitted=await call('/api/reviews',{author:'QA demo',body:'This review should remain in moderation.',rating:5,tag:'crust'},201);
assert.equal(submitted.status,'pending');
assert.deepEqual(await call('/api/reviews'),approvedBefore);
for(const page of ['/','/menu','/build-your-own','/deals','/about','/catering','/support','/checkout','/track-order','/track-order/'+orderId,'/pizza.webp']){
 const response=await fetch(base+page);
 assert.equal(response.status,200,page);
 await response.arrayBuffer();
}
assert.equal((await fetch(base+'/not-a-page')).status,404);
console.log('Menu, promotions, order pricing, delivery and pickup, tracking, tickets, reviews and routes passed.');
