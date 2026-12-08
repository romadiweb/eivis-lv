"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Expand, Search, X } from "lucide-react";
import { screenshots, type Screenshot } from "./screenshot-data";
const normalize=(value:string)=>value.toLocaleLowerCase('lv').normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const categories=['Visi',...new Set(screenshots.map(item=>item.category))];
function Viewer({items,initial,opener,onClose}:{items:Screenshot[];initial:string;opener:HTMLElement|null;onClose:()=>void}){
 const [index,setIndex]=useState(items.findIndex(item=>item.id===initial));
 const dialog=useRef<HTMLDialogElement>(null);
 const current=items[index];
 useEffect(()=>{const previous=document.body.style.overflow;document.body.style.overflow='hidden';dialog.current?.showModal();return()=>{document.body.style.overflow=previous;requestAnimationFrame(()=>opener?.focus());};},[opener]);
 function step(direction:number){setIndex(value=>(value+direction+items.length)%items.length);}
 return <dialog ref={dialog} className="screen-viewer" aria-labelledby="screen-viewer-title" onCancel={event=>{event.preventDefault();onClose();}} onClick={event=>{if(event.target===event.currentTarget)onClose();}} onKeyDown={event=>{if(event.key==='Escape'){event.preventDefault();onClose();}if(event.key==='ArrowRight'){event.preventDefault();step(1);}if(event.key==='ArrowLeft'){event.preventDefault();step(-1);}}}>
  <div className="screen-viewer__surface"><header><div><span>{current.category}</span><h2 id="screen-viewer-title">{current.title}</h2></div><button autoFocus type="button" onClick={onClose} aria-label="Aizvērt ekrānuzņēmumu"><X size={22}/></button></header>
  <div className="screen-viewer__image"><Image key={current.id} src={current.fullImage} alt={current.alt} width={current.width} height={current.height} unoptimized /></div>
  <footer><div><p>{current.description}</p><a href={current.fullImage} target="_blank" rel="noopener noreferrer">Atvērt pilnā izmērā ↗</a></div><nav aria-label="Ekrānuzņēmumu pārlūkošana"><button type="button" onClick={()=>step(-1)} aria-label="Iepriekšējais ekrānuzņēmums"><ArrowLeft size={20}/></button><span aria-live="polite">{index+1} / {items.length}</span><button type="button" onClick={()=>step(1)} aria-label="Nākamais ekrānuzņēmums"><ArrowRight size={20}/></button></nav></footer></div>
 </dialog>;
}
export function ScreenshotGallery(){
 const [category,setCategory]=useState('Visi');const [query,setQuery]=useState('');const [viewer,setViewer]=useState<{id:string;items:Screenshot[];opener:HTMLElement|null}|null>(null);
 const filtering=category!=='Visi'||query.trim()!=='';
 const filtered=screenshots.filter(item=>(category==='Visi'||item.category===category)&&normalize([item.title,item.description,item.category,...item.tags].join(' ')).includes(normalize(query.trim())));
 const visible=filtering?filtered:filtered.filter(item=>!item.featured);
 function open(item:Screenshot,items=screenshots){setViewer({id:item.id,items,opener:document.activeElement as HTMLElement});}
 function card(item:Screenshot,featured=false,priority=false){return <article key={item.id} className={featured?'screen-card screen-card--feature':'screen-card'}><button type="button" className="screen-card__image" onClick={()=>open(item,featured?screenshots:filtered)} aria-label={`Apskatīt: ${item.title}`}><Image src={item.thumbnail} alt={item.alt} width={1200} height={675} sizes={priority?'(max-width: 760px) 100vw, 65vw':featured?'(max-width: 760px) 100vw, 50vw':'(max-width: 600px) 100vw, (max-width: 1000px) 50vw, 33vw'} preload={priority} unoptimized/><span className="screen-card__expand"><Expand size={18}/></span></button><div className="screen-card__copy"><span className="screen-category">{priority?'EIVIS pārskats':item.category}</span><h2><button type="button" onClick={()=>open(item,featured?screenshots:filtered)}>{item.title}</button></h2><p>{item.description}</p>{priority&&<button type="button" className="screen-text-action" onClick={()=>open(item)}>Apskatīt ekrānuzņēmumu <ArrowRight size={15}/></button>}</div></article>;}
 return <><section className="screen-featured" aria-label="Ieskats EIVIS darba vidēs">{card(screenshots[0],true,true)}<div className="screen-secondary">{card(screenshots[1],true)}{card(screenshots[2],true)}</div></section>
 <section className="screen-collection" aria-labelledby="screen-collection-title"><div className="screen-section-heading"><h2 id="screen-collection-title">Izpētiet EIVIS tuvāk.</h2><p>Atlasiet interesējošo darba vidi vai funkcionalitāti un apskatiet reālus EIVIS ekrānuzņēmumus.</p></div><div className="screen-toolbar"><div className="screen-filters" aria-label="Ekrānuzņēmumu kategorijas">{categories.map(name=><button type="button" key={name} aria-pressed={category===name} onClick={()=>setCategory(name)}>{name}</button>)}</div><label className="screen-search"><Search size={16}/><span className="screen-sr-only">Meklēt ekrānuzņēmumus</span><input type="search" value={query} onChange={event=>setQuery(event.target.value)} placeholder="Meklēt ekrānuzņēmumus..."/></label></div><p className="screen-count" aria-live="polite">{visible.length} ekrānuzņēmumi</p>{visible.length?<div className="screen-grid">{visible.map(item=>card(item))}</div>:<div className="screen-empty"><h3>Netika atrasts neviens ekrānuzņēmums.</h3><button type="button" className="pill-button pill-button--secondary" onClick={()=>{setCategory('Visi');setQuery('');}}>Notīrīt filtrus</button></div>}</section>
 {viewer&&<Viewer items={viewer.items} initial={viewer.id} opener={viewer.opener} onClose={()=>setViewer(null)}/>}</>;
}
