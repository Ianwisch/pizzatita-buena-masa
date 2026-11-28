'use client';
import {useEffect,useRef,type ComponentProps,type ReactNode} from 'react';
import {motion,useMotionValue,useSpring} from 'framer-motion';
import Link from 'next/link';
import {X} from 'lucide-react';
import {useShop} from './context';
import {type I18n} from '@/lib/catalog';
export function Button({children,className='',...props}:ComponentProps<typeof motion.button>){
 return <motion.button whileHover={{y:-2}} whileTap={{scale:.95}} transition={{type:'spring',stiffness:400,damping:24}} className={'btn '+className} {...props}>{children}</motion.button>;
}
export function Cta({href,children,alt=false}:{href:string;children:ReactNode;alt?:boolean}){
 const x=useSpring(useMotionValue(0),{stiffness:340,damping:27}),y=useSpring(useMotionValue(0),{stiffness:340,damping:27});
 return <motion.span style={{x,y}} onPointerMove={e=>{const r=e.currentTarget.getBoundingClientRect();x.set((e.clientX-r.left-r.width/2)*.14);y.set((e.clientY-r.top-r.height/2)*.23);}} onPointerLeave={()=>{x.set(0);y.set(0);}} className="cta-wrap"><Link className={'btn '+(alt?'secondary':'')} href={href}>{children}</Link></motion.span>;
}
export function Intro({badge,title,children}:{badge:string;title:string;children?:ReactNode}){
 return <section className="intro wrap"><span className="eyebrow">{badge}</span><h1>{title}</h1>{children&&<p>{children}</p>}</section>;
}
export function Reveal({children,className=''}:{children:ReactNode;className?:string}){
 return <motion.div className={className} initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.13}} transition={{duration:.38}}>{children}</motion.div>;
}
export function Modal({title,close,side=false,children}:{title:string;close:()=>void;side?:boolean;children:ReactNode}){
 const ref=useRef<HTMLDialogElement>(null);
 const {t}=useShop();
 useEffect(()=>{const d=ref.current;d?.showModal();return()=>d?.close();},[]);
 return <dialog ref={ref} className={side?'drawer':''} onCancel={e=>{e.preventDefault();close();}} onClick={e=>{if(e.target===e.currentTarget)close();}}>
  <motion.div className="dialog-content" initial={side?{x:100,opacity:.4}:{y:10,opacity:.7}} animate={{x:0,y:0,opacity:1}} transition={{type:'spring',stiffness:300,damping:26}}>
   <div className="between"><h2>{title}</h2><button className="icon" aria-label={t('Cerrar','Close')} onClick={close}><X size={20}/></button></div>{children}
  </motion.div>
 </dialog>;
}
export function Options({label,entries,value,change}:{label:string;entries:Record<string,I18n>;value:string;change:(key:string)=>void}){
 const {locale}=useShop();
 return <label>{label}<select value={value} onChange={e=>change(e.target.value)}>{Object.entries(entries).map(([k,v])=><option value={k} key={k}>{v[locale]}</option>)}</select></label>;
}

