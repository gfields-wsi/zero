import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ConversationSession } from './adapter';
import './style.css';
const customers = [{ id: 'pela', name: 'Pela Case', domain: 'pelacase.com', aliases: ['Pela'] }, { id: 'miik', name: 'Miik', domain: 'miik.ca', aliases: ['Miik'] }];
const session = new ConversationSession('pela', customers);
function App() {
 const [input,setInput]=useState(''); const [selected,setSelected]=useState('pela');
 const [messages,setMessages]=useState<{role:string,text:string}[]>([]);
 function submit(event: React.FormEvent) { event.preventDefault(); if(!input.trim())return;
  const {result,effect}=session.submit(input);setSelected(session.selectedId);
  setMessages(old=>[...old,{role:'You',text:input},{role:'Assistant',text:result.text??''},...(effect?[{role:'Unexecuted action request',text:JSON.stringify(effect,null,2)}]:[])]);setInput('');
 }
 return <main><header><span>WSI VENTURES · DEVELOPER EXAMPLE</span><h1>Zero</h1><p>The existing WSI direct-response conversation engine.</p></header>
 <aside>This example only produces conversation and action requests. It does not run audits, open reports, or execute tools. Original replies are preserved, including wording that assumes a connected host.</aside>
 <nav><label>Customer <select value={selected} onChange={e=>{session.switchCustomer(e.target.value);setSelected(e.target.value);setMessages([])}}>{customers.map(c=><option key={c.id} value={c.id}>{c.name}</option>)}</select></label><button onClick={()=>{session.reset();setMessages([]);setInput('')}}>Reset conversation</button></nav>
 <section aria-label="Conversation" aria-live="polite">{messages.length?messages.map((m,i)=><article key={i}><strong>{m.role}</strong><pre>{m.text}</pre></article>):<p>Try “Hi”, “What is SEO?”, or “Audit example.com”.</p>}</section>
 <form onSubmit={submit}><label htmlFor="message">Message</label><textarea id="message" value={input} onChange={e=>setInput(e.target.value)}/><button type="submit">Send</button></form></main>
}
createRoot(document.getElementById('root')!).render(<App/>);
