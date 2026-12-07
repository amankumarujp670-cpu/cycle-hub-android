"use client";
import Link from "next/link";
import {useState} from "react";

const links=[["Home","/"],["MTB","/category/mtb"],["Road","/category/road"],["Kids","/category/kids"],["Ladies","/category/ladies"],["Hybrid","/category/hybrid"],["Offers","/offers"],["My Orders","/orders"],["Account","/account"],["About","/about"],["Contact","/contact"]];
export default function Header(){
 const [open,setOpen]=useState(false);
 return <>
  <header className="nav">
   <button className="hamb" aria-label="Open menu" onClick={()=>setOpen(true)}>☰</button>
   <Link className="brand" href="/" onClick={()=>setOpen(false)}><span className="brandMark">C</span><span><b>CYCLE <i>HUB</i></b><small>RIDE BETTER. LIVE BETTER.</small></span></Link>
   <span className="navSport">RACE-READY RIDES</span>
   <Link className="cartLink" href="/cart">BAG ↗</Link>
  </header>
  <div className={open?"drawerBackdrop show":"drawerBackdrop"} onClick={()=>setOpen(false)} />
  <aside className={open?"sideDrawer open":"sideDrawer"} aria-hidden={!open}>
   <div className="drawerTop"><Link className="brand" href="/" onClick={()=>setOpen(false)}><span className="brandMark">C</span><span><b>CYCLE <i>HUB</i></b><small>RIDE BETTER. LIVE BETTER.</small></span></Link><button className="drawerClose" onClick={()=>setOpen(false)} aria-label="Close menu">×</button></div>
   <div className="drawerEyebrow">EXPLORE THE RIDE</div>
   <nav className="drawerLinks">{links.map(([label,href],i)=><Link key={href} href={href} onClick={()=>setOpen(false)}><span>{String(i+1).padStart(2,"0")}</span>{label}<b>↗</b></Link>)}</nav>
   <div className="drawerBottom"><small>NEED HELP WITH YOUR RIDE?</small><a href="https://wa.me/918404842598">CHAT WITH CYCLE HUB ↗</a></div>
  </aside>
 </>;
}