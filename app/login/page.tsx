'use client';

import Link from 'next/link';
import { useState, type FormEvent } from 'react';

const API = process.env.NEXT_PUBLIC_API_URL || (process.env.NODE_ENV === 'development' ? 'http://localhost:5000' : 'https://api.indianluxuryhouse.com');

export default function LoginPage() {
  const [email,setEmail]=useState(''); const [code,setCode]=useState(''); const [sent,setSent]=useState(false); const [message,setMessage]=useState(''); const [busy,setBusy]=useState(false);
  async function submit(event:FormEvent<HTMLFormElement>){event.preventDefault();setBusy(true);setMessage('');try{const response=await fetch(`${API}/api/auth/login/${sent?'verify-code':'request-code'}`,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(sent?{email,code}:{email})});const data=await response.json();if(!response.ok)throw new Error(data.message||'Sign in failed.');if(!sent){setSent(true);setMessage(data.message);}else{localStorage.setItem('ilh_customer_token',data.token);setMessage('You are signed in.');}}catch(error){setMessage(error instanceof Error?error.message:'Could not reach the server.');}finally{setBusy(false);}}
  return <main className="auth-page"><section className="auth-panel"><p className="eyebrow">Indian Luxury House</p><h1>Welcome back</h1><p className="auth-intro">{sent?'Enter the 6-digit code sent to your email.':'Enter your email to receive a secure sign-in code.'}</p><form onSubmit={submit}><label>Email address<input type="email" autoComplete="email" required value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com" /></label>{sent&&<label>Sign-in code<input inputMode="numeric" maxLength={6} required value={code} onChange={e=>setCode(e.target.value)} placeholder="000000" /></label>}<button disabled={busy}>{busy?'Please wait':sent?'Verify & sign in':'Send sign-in code'}</button></form>{message&&<p role="status" className="auth-intro">{message}</p>}<p className="auth-switch">New to ILH? <Link href="/signup">Create an account</Link></p></section></main>;
}
