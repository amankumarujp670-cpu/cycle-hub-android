"use client";
import {useEffect,useState} from "react";
import ProductCard from "@/components/ProductCard";
import {products as fallback} from "@/lib/store";
import {supabase} from "@/lib/supabase";

export default function ProductGrid({category,limit}:{category?:string;limit?:number}){
 const [items,setItems]=useState<any[]>(fallback.filter(p=>!category||p.type.toLowerCase()===category.toLowerCase()).slice(0,limit||20));
 useEffect(()=>{
  let live=true;
  async function load(){
   const client=supabase;
   if(!client)return;
   let query=client.from("products").select("id,name,brand,model_code,description,mrp,sale_price,stock_qty,is_active,is_featured,categories(name),product_images(storage_path,sort_order)").eq("is_active",true).order("is_featured",{ascending:false});
   const {data,error}=await query;
   if(error||!data?.length||!live)return;
   const mapped=data.map((row:any)=>({
    id:row.id,name:row.name,type:row.categories?.[0]?.name||"Bicycle",
    price:Number(row.sale_price||row.mrp||0),mrp:Number(row.mrp||0),
    tag:row.is_featured?"FEATURED":Number(row.stock_qty||0)>0?"IN STOCK":"CHECK AVAILABILITY",
    img:row.product_images?.length?client.storage.from("product-images").getPublicUrl(row.product_images.sort((a:any,b:any)=>a.sort_order-b.sort_order)[0].storage_path).data.publicUrl:"",
    desc:row.description||""
   })).filter((p:any)=>!category||p.type.toLowerCase()===category.toLowerCase());
   if(live&&mapped.length)setItems(mapped.slice(0,limit||20));
  }
  load();return()=>{live=false};
 },[category,limit]);
 return <div className="productGrid">{items.map(p=><ProductCard key={p.id} p={p}/>)}</div>;
}
