"use client";
import {useState} from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import {supabase} from "@/lib/supabase";
export default function Account(){
 const [email,setEmail]=useState("");
 const [token,setToken]=useState("");
 const [sent,setSent]=useState(false);
 const [busy,setBusy]=useState(false);
 const [message,setMessage]=useState("");
 async function sendCode(){
  if(!supabase){setMessage("Account service is not configured yet.");return}
  if(!email.includes("@")){setMessage("Enter a valid email address.");return}
  setBusy(true);setMessage("");
  const {error}=await supabase.auth.signInWithOtp({email,options:{shouldCreateUser:true}});
  setBusy(false);
  if(error)setMessage(error.message);else{setSent(true);setMessage("A one-time sign-in code has been sent to your email.");}
 }
 async function verify(){
  if(!supabase)return;
  setBusy(true);setMessage("");
  const {error}=await supabase.auth.verifyOtp({email,token,type:"email"});
  setBusy(false);
  setMessage(error?error.message:"You are signed in. Your account is ready.");
 }
 async function signOut(){if(!supabase)return;await supabase.auth.signOut();setSent(false);setToken("");setMessage("You have signed out.");}
 return <><Header/><main className="pageWrap"><span className="eyebrow">YOUR CYCLE HUB ACCOUNT</span><h1>RIDER PROFILE</h1><p className="pageIntro">Browse as a guest, or sign in with an email one-time code to access account features.</p><section className="checkoutCard trackCard"><h2>{sent?"VERIFY YOUR EMAIL":"OPTIONAL SIGN IN"}</h2><label>Email address<input type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com"/></label>{sent&&<label>One-time code<input value={token} onChange={e=>setToken(e.target.value)} inputMode="numeric" placeholder="Enter email code"/></label>}{!sent?<button className="btn primary orderBtn" disabled={busy} onClick={sendCode}>{busy?"SENDING…":"SEND SIGN-IN CODE ↗"}</button>:<button className="btn primary orderBtn" disabled={busy} onClick={verify}>{busy?"VERIFYING…":"VERIFY & SIGN IN ↗"}</button>}<button className="accountSignout" onClick={signOut}>SIGN OUT</button>{message&&<p className="accountMessage">{message}</p>}</section></main><Footer/></>;
}
