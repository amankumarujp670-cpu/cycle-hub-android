"use client";
import {useEffect,useMemo,useState} from "react";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import {money,products} from "@/lib/store";

type CartLine={id:number|string;qty:number;product?:any};
export default function Cart(){
 const [cart,setCart]=useState<CartLine[]>([]);
 const [delivery,setDelivery]=useState("local");
 const [payment,setPayment]=useState("cod");
 const [name,setName]=useState("");
 const [phone,setPhone]=useState("");
 const [address,setAddress]=useState("");
 useEffect(()=>{try{setCart(JSON.parse(localStorage.getItem("cyclehub-cart")||"[]"))}catch{}},[]);
 const lines=useMemo(()=>cart.map(line=>({...line,product:line.product||products.find(p=>String(p.id)===String(line.id))})).filter(x=>x.product),[cart]);
 const total=lines.reduce((sum,line)=>sum+(line.product?.price||0)*line.qty,0);
 function save(next:CartLine[]){setCart(next);localStorage.setItem("cyclehub-cart",JSON.stringify(next))}
 function order(){
  if(!lines.length||!name.trim()||phone.trim().length<10||!address.trim()){alert("Please complete your name, 10-digit phone number and delivery address.");return}
  const itemText=lines.map(x=>x.product?.name+" x "+x.qty+" = "+money((x.product?.price||0)*x.qty)).join("%0A");
  const msg="CYCLE HUB ORDER ENQUIRY%0AName: "+encodeURIComponent(name)+"%0APhone: "+encodeURIComponent(phone)+"%0ADelivery: "+delivery+"%0APayment: "+(payment==="cod"?"Cash on Delivery":"Online payment link required")+"%0AAddress: "+encodeURIComponent(address)+"%0AItems:%0A"+itemText+"%0ATotal: "+money(total);
  window.location.href="https://wa.me/918404842598?text="+msg;
 }
 return <><Header/><main className="pageWrap"><span className="eyebrow">YOUR NEXT RIDE IS ONE STEP AWAY</span><h1>YOUR BAG</h1>
  {!lines.length?<div className="emptyCart"><h2>Your bag is waiting for a ride.</h2><p className="pageIntro">Explore bicycles and add your favourite model.</p><Link className="btn primary" href="/">EXPLORE BICYCLES ↗</Link></div>:
  <div className="checkoutLayout"><section className="cartLines">{lines.map(x=><article className="cartLine" key={x.id}><img src={x.product!.img} alt={x.product!.name}/><div className="cartLineInfo"><small>{x.product!.type} BICYCLE</small><h3>{x.product!.name}</h3><b>{money(x.product!.price)}</b><div className="qtyControl"><button onClick={()=>save(cart.map(c=>c.id===x.id?{...c,qty:Math.max(1,c.qty-1)}:c))}>−</button><span>{x.qty}</span><button onClick={()=>save(cart.map(c=>c.id===x.id?{...c,qty:c.qty+1}:c))}>+</button><button className="removeItem" onClick={()=>save(cart.filter(c=>c.id!==x.id))}>REMOVE</button></div></div></article>)}</section>
  <section className="checkoutCard"><h2>DELIVERY & PAYMENT</h2><label>Full name<input value={name} onChange={e=>setName(e.target.value)} placeholder="Your name"/></label><label>Mobile number<input value={phone} onChange={e=>setPhone(e.target.value)} inputMode="numeric" placeholder="10-digit mobile number"/></label><label>Delivery address<textarea value={address} onChange={e=>setAddress(e.target.value)} placeholder="Village, city, district, state and PIN code"/></label>
   <div className="choiceLabel">DELIVERY TYPE</div><div className="choiceGrid"><button className={delivery==="local"?"choice active":"choice"} onClick={()=>setDelivery("local")}>LOCAL DELIVERY</button><button className={delivery==="all_india"?"choice active":"choice"} onClick={()=>setDelivery("all_india")}>ALL INDIA</button></div>
   <div className="choiceLabel">PAYMENT METHOD</div><div className="choiceGrid"><button className={payment==="cod"?"choice active":"choice"} onClick={()=>setPayment("cod")}>CASH ON DELIVERY</button><button className={payment==="online"?"choice active":"choice"} onClick={()=>setPayment("online")}>ONLINE PAYMENT</button></div>
   <div className="totalRow"><span>Subtotal</span><b>{money(total)}</b></div><div className="totalRow"><span>Delivery</span><span>Confirmed by team</span></div><div className="totalRow grand"><span>Estimated total</span><b>{money(total)}</b></div>
   <button className="btn primary orderBtn" onClick={order}>SEND ORDER ENQUIRY ↗</button><small className="secureNote">Order details are sent to CYCLE HUB on WhatsApp. Online payment is completed only through a verified payment link shared by the shop.</small>
  </section></div>}
 </main><Footer/></>
}