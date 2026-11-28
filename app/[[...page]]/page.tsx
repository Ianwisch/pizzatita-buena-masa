import {notFound} from 'next/navigation';
import {Storefront} from '@/components/storefront';
const pages=['menu','build-your-own','deals','about','catering','support','checkout','track-order'];
export default async function Page({params}:{params:Promise<{page?:string[]}>}) {
 const {page=[]}=await params;
 const [view='home',id]=page;
 if(page.length&&(!pages.includes(view)||page.length>(view==='track-order'?2:1)))notFound();
 return <Storefront view={view} orderId={id}/>;
}

