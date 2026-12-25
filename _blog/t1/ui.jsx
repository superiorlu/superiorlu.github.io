import {useState,useRef,useEffect} from 'react';
import {ASSETS,PREVIEWS} from './media.mjs';

export function useNumber(key,limit){
 const name='neolu.t1.trial.'+key;
 const [v,set]=useState(null);
 useEffect(()=>{
   try {
     const i=Number(localStorage.getItem(name));
     set(Number.isInteger(i)&&i>=0&&i<limit?i:0);
   } catch { set(0) }
 },[name,limit]);
 useEffect(()=>{if(v!==null)try{localStorage.setItem(name,v)}catch{}},[v,name]);
 return [v??0,set];
}
const lines={
 bolt:'M13.5 2 4 14h7l-.5 8L20 9.5h-7z',
 arrow:'M4 12h16m-6-6 6 6-6 6',
 down:'M12 4v16m-6-6 6 6 6-6',
 up:'M12 20V4m-6 6 6-6 6 6',
 ext:'M5 19 19 5M7 5h12v12',
 next:'m9 5 7 7-7 7',prev:'m15 5-7 7 7 7',
 close:'m5 5 14 14M19 5 5 19',
 photo:'M3 7h4l2-3h6l2 3h4v13H3ZM16 13a4 4 0 1 0-8 0 4 4 0 1 0 8 0Z',
 scan:'M3 8V5q0-2 2-2h3m8 0h3q2 0 2 2v3m0 8v3q0 2-2 2h-3m-8 0H5q-2 0-2-2v-3M2 12h20M7 8h2m3 0h5M7 16h10',
 shield:'M12 2 4 5v6q0 7 8 11 8-4 8-11V5zM8.5 12l2 2 5-5',
 book:'M12 6q-4-3-10-1v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14',
 check:'m5 12 4.5 4.5L19 7',
 expand:'M4 9V4h5m6 0h5v5m0 6v5h-5M9 20H4v-5',
 zoom:'M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0Zm-2 6 6 6M6.5 10h7M10 6.5v7',
 shrink:'M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0Zm-2 6 6 6M6.5 10h7',
 download:'M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5',
 menu:'M3 7h18M3 17h18',
 plus:'M5 12h14M12 5v14',info:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM12 8v.15M12 11v5',
 tablet:'M4 5h16q2 0 2 2v10q0 2-2 2H4q-2 0-2-2V7q0-2 2-2ZM10 16h4'
};
export function Icon({name,size=18}){
 return <svg width={size} height={size} viewBox="0 0 24 24" fill={name==='bolt'?'currentColor':'none'} stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={lines[name]}/></svg>
}
export function Afd({children,cls=''}){
 return <a href="https://ifdian.net/a/NeoLu" rel="noopener noreferrer" target="_blank" className={'btn afd '+cls}><Icon name="bolt" size={17}/>{children||'爱发电主页'}<Icon name="ext" size={15}/></a>
}
export function Brand(){
 return <a className="brand" href="#top" aria-label="NeoLu · 回到页首"><svg width="34" height="34" viewBox="0 0 34 34" aria-hidden="true"><path fill="#245cf6" d="M1 30 8 4h7l-7 26Zm18 0 7-26h7l-7 26Z"/><path fill="#122552" d="m8 4 11 26h7L15 4Z"/></svg>NeoLu</a>
}
const nav=[['check','型号自查'],['compare','实机对比'],['read','免费试读'],['faq','常见问题']];
export function Nav(){
 const [menu,show]=useState(false);
 const [current,hilite]=useState('');
 useEffect(()=>{
   function updated(){
     const seen=nav.filter(([id])=>document.getElementById(id)?.getBoundingClientRect().top<136);
     hilite(seen.length?seen[seen.length-1][0]:'');
   }
   function key(e){if(e.key==='Escape')show(false)}
   function close(e){if(!e.target.closest('header'))show(false)}
   window.addEventListener('scroll',updated,{passive:true});updated();
   window.addEventListener('keydown',key);window.addEventListener('pointerdown',close);
   return ()=>{window.removeEventListener('scroll',updated);window.removeEventListener('keydown',key);window.removeEventListener('pointerdown',close)};
 },[]);
 return <header><div className="wrap headin">
   <div onClick={()=>show(false)}><Brand/></div>
   <nav id="primary" className={menu?'is-open':''} aria-label="试读导航">{nav.map(([key,name])=><a href={'#'+key} aria-current={current===key?'location':undefined} key={key} onClick={()=>show(false)}>{name}</a>)}</nav>
   <Afd/>
   <button className="hamburger iconbtn" onClick={()=>show(!menu)} aria-label={menu?'收起菜单':'展开菜单'} aria-expanded={menu} aria-controls="primary"><Icon name={menu?'close':'menu'} size={23}/></button>
 </div></header>
}
export function Picture({item,eager=false}){
 const {id,alt,area}=item;
 const src=eager ? ASSETS[id] : PREVIEWS[id] ?? ASSETS[id];
 const priority=eager||id.startsWith('page')?'high':'low';
 const image=<img loading={eager?'eager':'lazy'} fetchPriority={priority} decoding="async" alt={alt} src={src}/>;
 return area?<div className={'crop '+area}>{image}</div>:image;
}

export function Viewer({data,onClose}){
 const {items,index,heading,select}=data;
 const [i,go]=useState(index),[zoom,magnify]=useState(false);
 const dlg=useRef(),canvas=useRef(),startTouch=useRef(null);
 const item=items[i],isBook=!!select;
 function move(inc){
   let n=i+inc;
   if(n<0||n>=items.length)return;
   go(n);magnify(false);select?.(n)
 }
 useEffect(()=>{
   let el=dlg.current;
   el.showModal();document.documentElement.classList.add('locked');
   return ()=>{el.close();document.documentElement.classList.remove('locked')}
 },[]);
 useEffect(()=>{canvas.current.scrollTo({top:0,left:0,behavior:'instant'})},[i,zoom]);
 const controls=<><button className="iconbtn" aria-label="上一张" disabled={!i} onClick={()=>move(-1)}><Icon name="prev"/></button><span className="count">{i+1} / {items.length}</span><button className="iconbtn" aria-label="下一张" disabled={i===items.length-1} onClick={()=>move(1)}><Icon name="next"/></button></>;
 return <dialog ref={dlg} aria-label={heading} onCancel={e=>{e.preventDefault();onClose()}}
 onKeyDown={e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();move(e.key==='ArrowLeft'?-1:1)}}}>
   <div className="viewtop"><strong>{heading}</strong><div><button className="iconbtn" onClick={()=>magnify(!zoom)} aria-label={zoom?'适合屏幕':'放大查看'}><Icon name={zoom?'shrink':'zoom'} size={22}/></button><button className="iconbtn" onClick={onClose} aria-label="关闭"><Icon name="close" size={24}/></button></div></div>
   <div ref={canvas} className={'canvas '+(zoom?'zoomed':'')} onClick={e=>{if(e.target===canvas.current)onClose()}}
    onTouchStart={e=>{startTouch.current=e.touches.length===1?e.touches[0]:null}}
    onTouchEnd={e=>{const a=startTouch.current,b=e.changedTouches[0];if(!zoom&&a&&Math.abs(a.clientX-b.clientX)>55&&Math.abs(a.clientY-b.clientY)<55)move(b.clientX<a.clientX?1:-1)}}>
     <div className={'viewerimg '+(item.area?'cut':'')+' '+(isBook?'paper':'')} onClick={()=>magnify(!zoom)} key={i}><Picture item={item} eager/></div>
   </div>
   <div className="viewbar" aria-live="polite"><span>{item.alt}</span><div>{controls}</div></div>
 </dialog>
}
