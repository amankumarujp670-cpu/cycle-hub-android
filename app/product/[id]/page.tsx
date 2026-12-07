"use client";
import {useEffect,useState} from "react";
import Link from "next/link";
import {useParams} from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import {money,products} from "@/lib/store";
import {supabase} from "@/lib/supabase";
export default function ProductPage(){
 const params=useParams();
 const slug=String(params.id||"");
 const [product,setProduct]=useState<any>(products.find(p=>String(p.id)===slug)||null);
 useEffect(()=>{
  let live=true;
  async function load(){
   const client=supabase;
   if(!client||!slug||/^\d+$/.test(slug))return;
   const {data,error}=await client.from("products").select("id,name,brand,model_code,description,mrp,sale_price,stock_qty,is_active,categories(name),product_images(storage_path,sort_order)").eq("id",slug).eq("is_active",true).maybeSingle();
   if(error||!data||!live)return;
   const image=data.product_images?.length?client.storage.from("product-images").getPublicUrl(data.product_images.sort((a:any,b:any)=>a.sort_order-b.sort_order)[0].storage_path).data.publicUrl:"";
   setProduct({id:data.id,name:data.name,type:data.categories?.[0]?.name||"Bicycle",price:Number(data.sale_price||data.mrp||0),mrp:Number(data.mrp||0),tag:Number(data.stock_qty||0)>0?"IN STOCK":"CHECK AVAILABILITY",img:image,desc:data.description||""});
  }
  load();return()=>{live=false};
 },[slug]);
 function addToBag(){
  if(!product)return;
  let cart:any[]=[];try{cart=JSON.parse(localStorage.getItem("cyclehub-cart")||"[]")}catch{}
  const found=cart.find(x=>String(x.id)===String(product.id));
  if(found)found.qty+=1;else cart.push({id:product.id,qty:1,product});
  localStorage.setItem("cyclehub-cart",JSON.stringify(cart));
  alert(product.name+" added to your bag.");
 }
 if(!product)return <><Header/><main className="pageWrap"><h1>RIDE NOT FOUND</h1><p className="pageIntro">This bicycle may have been removed or is not available yet.</p><Link className="btn primary" href="/">BACK TO COLLECTION</Link></main><Footer/></>;
 return <><Header/><main className="detailPage"><div className="detailImage">{product.img?<img src={product.img} alt={product.name}/>:<div className="imagePlaceholder">CYCLE HUB</div>}</div><div><span className="eyebrow">{product.type} · CYCLE HUB SPORT COLLECTION</span><h1>{product.name}</h1><div className="detailPrice">{money(product.price)} {product.mrp>product.price&&<del>{money(product.mrp)}</del>}</div><p>{product.desc}</p><div className="productFacts"><span>✓ Quality checked</span><span>✓ Local & all-India delivery options</span><span>✓ Shop support available</span></div><button className="btn primary" onClick={addToBag}>ADD TO BAG +</button><Link className="detailLink" href="/cart">VIEW BAG ↗</Link><p className="secureNote">Final stock, delivery charge and payment availability are confirmed by CYCLE HUB before order acceptance.</p></div></main><Footer/></>;
}
