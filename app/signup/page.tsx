 'use client';

import Link from 'next/link';
import { useState, type FormEvent } from 'react';

const API = process.env.NEXT_PUBLIC_API_URL || (process.env.NODE_ENV === 'development' ? 'http://localhost:5000' : 'https://api.indianluxuryhouse.com');

export default function SignupPage() {
  const [message,setMessage]=useState(''); const [busy,setBusy]=useState(false);
  async function submit(event:FormEvent<HTMLFormElement>){event.preventDefault();setBusy(true);setMessage('');const form=new FormData(event.currentTarget);try{const response=await fetch(`${API}/api/auth/signup`,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name:form.get('name'),phone:form.get('phone'),email:form.get('email')})});const data=await response.json();if(!response.ok)throw new Error(data.message||'Could not create account.');setMessage(data.message);}catch(error){setMessage(error instanceof Error?error.message:'Could not reach the server.');}finally{setBusy(false);}}
  return <main className="auth-page"><section className="auth-panel"><p className="eyebrow">Indian Luxury House</p><h1>Create your account</h1><p className="auth-intro">Join our private circle for considered access to the House.</p><form onSubmit={submit}><label>Full name<input type="text" name="name" autoComplete="name" required placeholder="Your name" /></label><label>Phone number<input type="tel" name="phone" autoComplete="tel" required placeholder="+91" /></label><label>Email address<input type="email" name="email" autoComplete="email" required placeholder="you@example.com" /></label><button disabled={busy}>{busy?'Please wait':'Create account'}</button></form>{message&&<p role="status" className="auth-intro">{message}</p>}<p className="auth-switch">Already a member? <Link href="/login">Log in</Link></p></section></main>;
}
