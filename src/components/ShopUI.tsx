import { Link,useRouter } from '@tanstack/react-router';
import { SiteHeader } from './SiteHeader';
import { SiteFooter } from './SiteFooter';
export const inputClass='w-full bg-background border border-border rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary';
export const buttonClass='inline-flex justify-center items-center gap-2 bg-primary text-primary-foreground font-semibold px-5 py-3 rounded-lg hover:opacity-90 disabled:opacity-50';
export function ShopPage({children}:{children:React.ReactNode}){return <><SiteHeader/><main className="container mx-auto px-6 lg:px-10 py-12 max-w-7xl">{children}</main><SiteFooter/></>;}
export function Field({label,children}:{label:string;children:React.ReactNode}){return <label className="block text-sm font-medium space-y-2"><span>{label}</span>{children}</label>;}
export function PageTitle({label,title,description}:{label:string;title:string;description?:string}){return <header className="mb-8"><p className="text-accent text-xs uppercase tracking-[.2em]">{label}</p><h1 className="text-3xl md:text-5xl font-bold mt-2">{title}</h1>{description&&<p className="text-muted-foreground mt-4">{description}</p>}</header>;}
export function LoadError({reset}:{reset:()=>void}){const router=useRouter();return <ShopPage><h1 className="text-2xl font-bold">Unable to load this page</h1><button className={buttonClass+' mt-6'} onClick={()=>{void router.invalidate();reset();}}>Try again</button></ShopPage>;}
export function Missing(){return <ShopPage><h1 className="text-2xl font-bold">Car not found or no longer available</h1><Link to="/inventory" className={buttonClass+' mt-6'}>Browse inventory</Link></ShopPage>;}
export function pageHead(title:string,description:string){return {meta:[{title:`${title} — Abay Motors Ethiopia`},{name:'description',content:description},{property:'og:title',content:`${title} — Abay Motors Ethiopia`},{property:'og:description',content:description},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary'}]};}
