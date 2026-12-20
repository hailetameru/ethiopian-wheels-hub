import { createFileRoute } from '@tanstack/react-router';
import { useSuspenseQuery } from '@tanstack/react-query';
import { carsOptions } from '@/lib/shop-queries';
import { type Filters } from '@/lib/shop-schema';
import { CarCard } from '@/components/CarCard';
import { ShopPage,PageTitle,LoadError,Missing,Field,inputClass,buttonClass,pageHead } from '@/components/ShopUI';
export const Route=createFileRoute('/inventory')({
 validateSearch:(s:Record<string,unknown>):Filters=>({q:typeof s['q']==='string'?s['q']:undefined,brand:typeof s['brand']==='string'?s['brand']:undefined,condition:s['condition']==='New'||s['condition']==='Used'?s['condition']:undefined,body:['SUV','Sedan','Hatchback','Pickup'].includes(String(s['body']))?s['body'] as Filters['body']:undefined,min:typeof s['min']==='number'?Math.max(0,s['min']):undefined,max:typeof s['max']==='number'?Math.max(0,s['max']):undefined,year:typeof s['year']==='number'?Math.max(1900,Math.min(2100,s['year'])):undefined,page:typeof s['page']==='number'?Math.max(0,Math.floor(s['page'])):0}),
 loaderDeps:({search})=>search,
 loader:({context,deps})=>context.queryClient.ensureQueryData(carsOptions(deps)),
 component:Inventory,errorComponent:LoadError,notFoundComponent:Missing,head:()=>pageHead('Inventory','Browse new and used cars with ETB pricing, year, condition and brand filters.')
});
function Inventory(){const filters=Route.useSearch();const navigate=Route.useNavigate();const {data}=useSuspenseQuery(carsOptions(filters));const update=(key:keyof Filters,value:string)=>{void navigate({to:'.',search:prev=>({...prev,[key]:value?(['min','max','year'].includes(key)?Number(value):value):undefined,page:0}),replace:true});};
 return <ShopPage><PageTitle label="Find your next car" title="Explore our inventory" description="Prices in Ethiopian Birr. Demo listings are illustrative; verify real stock before ordering."/>
 <form className="card-surface rounded-2xl p-5 grid sm:grid-cols-2 lg:grid-cols-4 gap-4" onSubmit={e=>e.preventDefault()}>
 <Field label="Search cars"><input className={inputClass} value={filters.q??''} maxLength={100} placeholder="Search make or model…" onChange={e=>update('q',e.target.value)}/></Field>
 <Field label="Brand"><select className={inputClass} value={filters.brand??''} onChange={e=>update('brand',e.target.value)}><option value="">All brands</option>{['Toyota','Mercedes-Benz','Hyundai','Nissan','Suzuki','BYD','Volkswagen','BMW'].map(v=><option key={v}>{v}</option>)}</select></Field>
 <Field label="Condition"><select className={inputClass} value={filters.condition??''} onChange={e=>update('condition',e.target.value)}><option value="">New & used</option><option>New</option><option>Used</option></select></Field>
 <Field label="Body type"><select className={inputClass} value={filters.body??''} onChange={e=>update('body',e.target.value)}><option value="">All types</option>{['SUV','Sedan','Hatchback','Pickup'].map(v=><option key={v}>{v}</option>)}</select></Field>
 <Field label="Minimum price (ETB)"><input type="number" min="0" className={inputClass} value={filters.min??''} onChange={e=>update('min',e.target.value)}/></Field>
 <Field label="Maximum price (ETB)"><input type="number" min="0" className={inputClass} value={filters.max??''} onChange={e=>update('max',e.target.value)}/></Field>
 <Field label="Year"><input type="number" min="1900" max="2100" className={inputClass} value={filters.year??''} onChange={e=>update('year',e.target.value)}/></Field>
 <button type="button" className={buttonClass+' self-end'} onClick={()=>void navigate({to:'.',search:{}})}>Reset filters</button></form>
 <p className="text-muted-foreground my-6">{data.count} {data.count===1?'car':'cars'} available</p>
 {data.cars.length?<div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">{data.cars.map(car=><CarCard key={car.id} car={car}/>)}</div>:<div className="card-surface rounded-2xl p-12 text-center">No cars match your filters</div>}
 <div className="flex justify-center gap-4 mt-8"><button className={buttonClass} disabled={!filters.page} onClick={()=>void navigate({to:'.',search:prev=>({...prev,page:Math.max(0,(prev.page??0)-1)})})}>Previous</button><span className="self-center">Page {(filters.page??0)+1}</span><button className={buttonClass} disabled={((filters.page??0)+1)*12>=data.count} onClick={()=>void navigate({to:'.',search:prev=>({...prev,page:(prev.page??0)+1})})}>Next</button></div>
 </ShopPage>;
}
