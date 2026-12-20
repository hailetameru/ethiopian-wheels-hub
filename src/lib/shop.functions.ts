import { createServerFn } from '@tanstack/react-start';
import { z } from 'zod';
import { filterSchema } from './shop-schema';
import { publicClient } from './shop.server';
export const listCars=createServerFn({method:'GET'}).inputValidator((d:unknown)=>filterSchema.parse(d)).handler(async({data})=>{
 const db=publicClient();let query=db.from('cars').select('*',{count:'exact'}).eq('available',true).order('created_at',{ascending:false}).order('id');
 if(data.q){const safe=data.q.replace(/[^\p{L}\p{N}\s-]/gu,'');if(safe)query=query.or(`name.ilike.%${safe}%,brand.ilike.%${safe}%`);}
 if(data.brand)query=query.eq('brand',data.brand);if(data.condition)query=query.eq('condition',data.condition);if(data.body)query=query.eq('body_type',data.body);if(data.min!==undefined)query=query.gte('price',data.min);if(data.max!==undefined)query=query.lte('price',data.max);if(data.year)query=query.eq('year',data.year);
 const offset=data.page*12;const {data:rows,error,count}=await query.range(offset,offset+11);if(error)throw new Error('Unable to load inventory. Please retry.');
 const output=[];for(const row of rows??[]){let image_url='';if(row.image_path){const result=await db.storage.from('car-images').createSignedUrl(row.image_path,3600);image_url=result.data?.signedUrl??'';}output.push({...row,image_url});}
 return {cars:output,count:count??0};
});
export const getCar=createServerFn({method:'GET'}).inputValidator((d:unknown)=>z.object({id:z.string().uuid()}).parse(d)).handler(async({data})=>{
 const db=publicClient();const {data:car,error}=await db.from('cars').select('*').eq('id',data.id).eq('available',true).maybeSingle();if(error)throw new Error('Unable to load this car.');if(!car)return null;
 let image_url='';if(car.image_path){const result=await db.storage.from('car-images').createSignedUrl(car.image_path,3600);image_url=result.data?.signedUrl??'';}return {...car,image_url};
});
