"use client";
import {useMemo} from "react";
import Link from "next/link";
import {useParams} from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import {money,products} from "@/lib/store";
export default function ProductPage(){
 const params=useParams();
 const product=useMemo(()=>products.find(p=>String(p.id)===String(params.slug)),[params.slug]);
 function addToBag(){
  if(!product)return;
  let cart:any[]=[];try{cart=JSON.parse(localStorage.getItem("cyclehub-cart")||"[]")}catch{}
  const found=cart.find(x=>x.id===product.id);
  if(found)found.qty+=1;else cart.push({id:product.id,qty:1});
  localStorage.setItem("cyclehub-cart",JSON.stringify(cart));
  alert(product.name+" added to your bag.");
 }
 if(!product)return <><Header/><main className="pageWrap"><h1>RIDE NOT FOUND</h1><Link className="btn primary" href="/">BACK TO COLLECTION</Link></main><Footer/></>;
 return <><Header/><main className="detailPage"><div className="detailImage"><img src={product.img} alt={product.name}/></div><div><span className="eyebrow">{product.type} · CYCLE HUB SPORT COLLECTION</span><h1>{product.name}</h1><div className="detailPrice">{money(product.price)} {product.mrp>0&&<del>{money(product.mrp)}</del>}</div><p>{product.desc}</p><div className="productFacts"><span>✓ Quality checked</span><span>✓ Local & all-India delivery options</span><span>✓ Shop support available</span></div><button className="btn primary" onClick={addToBag}>ADD TO BAG +</button><Link className="detailLink" href="/cart">VIEW BAG ↗</Link><p className="secureNote">Final stock, delivery charge and payment availability are confirmed by CYCLE HUB before order acceptance.</p></div></main><Footer/></>;
}
