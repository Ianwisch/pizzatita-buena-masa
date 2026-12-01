import type {Metadata} from 'next';
import './style.css';
import './editorial.css';
import {ShopProvider} from '@/components/context';
export const metadata:Metadata={title:'Pizzatita Buena Masa',description:'Pizzería de masa madre y horno de leña · Wood-fired sourdough pizzeria'};
export default function Layout({children}:{children:React.ReactNode}) {
 return <html lang="es" suppressHydrationWarning><body><ShopProvider>{children}</ShopProvider></body></html>;
}