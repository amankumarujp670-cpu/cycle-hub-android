"use client";
import {useState} from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
export default function Orders(){
 const [phone,setPhone]=useState("");
 const [order,setOrder]=useState("");
 function track(){if(phone.trim().length<10||!order.trim()){alert("Enter your 10-digit phone number and order number.");return}const msg="CYCLE HUB ORDER TRACKING REQUEST%0AOrder number: "+encodeURIComponent(order)+"%0APhone: "+encodeURIComponent(phone);window.location.href="https://wa.me/918404842598?text="+msg}
 return <><Header/><main className="pageWrap"><span className="eyebrow">YOUR RIDE, YOUR DELIVERY</span><h1>TRACK YOUR ORDER</h1><p className="pageIntro">Enter the order number and phone number used at checkout. Our team will share the latest verified status.</p><section className="checkoutCard trackCard"><label>Order number<input value={order} onChange={e=>setOrder(e.target.value)} placeholder="Enter your order number"/></label><label>Mobile number<input value={phone} onChange={e=>setPhone(e.target.value)} inputMode="numeric" placeholder="10-digit mobile number"/></label><button className="btn primary orderBtn" onClick={track}>REQUEST ORDER STATUS ↗</button></section></main><Footer/></>;
}
