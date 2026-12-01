'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { options } from '@/lib/catalog';
import type { Line } from '@/lib/commerce';
import { useShop } from './context';

const toppings = Object.keys(options.topping) as (keyof typeof options.topping)[];
const piecesPerTopping = 4;

export function PizzaPreview({ line }: { line: Line }) {
 const { locale, t } = useShop();
 const reduced = useReducedMotion();
 const selected = line.toppings ?? [];
 const description = selected.map(key => options.topping[key][locale]).join(', ');

 return <div className="pizza-photo" role="img" aria-label={description
  ? t('Vista previa con ', 'Preview with ') + description
  : t('Vista previa de la base sin toppings', 'Preview of the base without toppings')}>
  <img className={'pizza-photo-base crust-' + line.crust} src="/lab/base.webp" alt="" width={560} height={560} fetchPriority="high" />
  {line.sauce !== 'red' && <span className={'pizza-photo-sauce sauce-' + line.sauce} />}
  {line.cheese !== 'none' && <img className={'pizza-photo-cheese cheese-' + line.cheese} src="/lab/cheese.webp" alt="" width={560} height={560} />}
  {selected.flatMap(key => Array.from({ length: piecesPerTopping }, (_, index) => {
   const slot = toppings.indexOf(key) + index * toppings.length;
   const angle = slot * 2.399963;
   const radius = 34 * Math.sqrt((slot + .5) / (toppings.length * piecesPerTopping));
   return <motion.img key={key + index} className="pizza-photo-piece" src={'/lab/' + key + '.webp'} alt="" width={96} height={96}
    style={{ left: 50 + Math.cos(angle) * radius + '%', top: 50 + Math.sin(angle) * radius + '%' }}
    initial={reduced ? false : { opacity: 0, y: -26, scale: 1.25 }}
    animate={{ opacity: 1, y: 0, scale: 1, rotate: slot * 37 % 360 }}
    transition={reduced ? { duration: 0 } : { type: 'spring', stiffness: 390, damping: 20, delay: index * .045 }} />;
  }))}
 </div>;
}
