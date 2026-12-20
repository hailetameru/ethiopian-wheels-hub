import { queryOptions } from '@tanstack/react-query';
import { listCars,getCar } from './shop.functions';
import type { Filters } from './shop-schema';
export const carsOptions=(filters:Filters={})=>queryOptions({queryKey:['cars',filters],queryFn:()=>listCars({data:filters}),staleTime:30000});
export const carOptions=(id:string)=>queryOptions({queryKey:['car',id],queryFn:()=>getCar({data:{id}}),staleTime:30000});
