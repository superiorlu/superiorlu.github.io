import {useLayoutEffect,useRef} from 'react';

// Draw a separate editorial illustration. Evidence in the gallery uses the original captures.
function Landscape(){
  const ref=useRef(null);
  useLayoutEffect(()=>{
    const w=1440,h=900,c=ref.current.getContext('2d',{alpha:false});
    let seed=2718;
    const rand=()=>((seed=(seed*1664525+1013904223)>>>0)/4294967296);
    function grad(y,H,colors){
      let g=c.createLinearGradient(0,y,0,H);
      colors.forEach((col,i)=>g.addColorStop(i/(colors.length-1),col));
      return g;
    }
    c.fillStyle=grad(0,635,['#133593','#2860da','#5f84ea','#9eaff5','#ffd1bb','#ffd99f']);
    c.fillRect(0,0,w,h);
    const glow=(x,y,r,sx,sy,color)=>{
      c.save();c.translate(x,y);c.scale(sx,sy);
      let g=c.createRadialGradient(0,0,0,0,0,r);g.addColorStop(0,color);g.addColorStop(1,color.slice(0,7)+'00');
      c.fillStyle=g;c.fillRect(-r,-r,r*2,r*2);c.restore();
    };
    glow(1070,430,545,1,.73,'#ffd0909e');
    for(let i=0;i<500;i++){
      let x=rand()*w,y=rand()*390;
      c.fillStyle='rgba(255,249,225,'+(1-y/390)*rand()+')';
      c.beginPath(); c.arc(x,y,rand()*1.7,0,2*Math.PI);c.fill();
    }
    for(let i=0;i<55;i++)glow(rand()*w,335+rand()*233,90+rand()*330,1,rand()*.047,'#ffdec95c');
    const sun=()=>{c.beginPath();c.arc(1090,320,98,0,Math.PI*2);c.fill()};
    glow(1090,320,252,1,1,'#ffb381e0');c.fillStyle=grad(220,419,['#fffde5','#ffeeac','#ff9e7a']);sun();
    for(let i=0;i<10;i++)glow(900+rand()*400,354+rand()*87,160+rand()*200,1,rand()*.035,'#ffddc588');
    // Jagged ridges with a different silhouette and depth for each layer.
    function ridge(points,rough,top,bottom,haze){
      const ys=new Array(w+1);
      function divide(x1,y1,x2,y2,amp){
        ys[x1]=y1;
        if(x2-x1<2)return;
        const m=Math.floor((x1+x2)/2),n=(y1+y2)/2+(rand()-.5)*amp;
        divide(x1,y1,m,n,amp*.63);divide(m,n,x2,y2,amp*.63);
      }
      for(let i=1;i<points.length;i++)divide(...points[i-1],...points[i],rough);
      c.beginPath();c.moveTo(0,h);
      for(let i=0;i<w;i++)c.lineTo(i,ys[i]);
      c.lineTo(w,h);c.closePath();
      c.fillStyle=grad(Math.min(...ys.slice(0,w)),Math.max(...ys.slice(0,w))+95,[top,bottom]);c.fill();
      if(haze){
        c.save();c.clip();
        for(let j=0;j<18;j++)glow(rand()*w,ys[Math.floor(w*rand())]+110,100+rand()*450,1,.11,haze);
        c.restore();
      }
    }
    ridge([[0,475],[210,526],[365,485],[540,549],[710,472],[815,455],[968,479],[1150,406],[1250,443],[1440,350]],72,'#8587cb','#f4bdcc','#ffe2e176');
    ridge([[0,406],[105,453],[274,473],[380,510],[560,556],[700,504],[825,489],[895,456],[982,501],[1072,480],[1210,532],[1440,419]],57,'#666dc5','#c8b5df','#fdd2d27d');
    ridge([[0,525],[105,557],[340,590],[480,636],[741,542],[830,565],[1010,508],[1180,470],[1315,447],[1440,391]],64,'#4656ab','#939bea','#ffd7e350');
    ridge([[0,441],[190,500],[254,541],[362,564],[468,606],[645,636],[782,673],[1068,609],[1210,663],[1300,660],[1440,690]],45,'#263e9a','#7c8ce0','#ffe2f942');
    ridge([[0,622],[140,605],[302,680],[480,701],[670,672],[780,642],[966,619],[1075,582],[1188,580],[1240,548],[1440,472]],48,'#243182','#5367be','#babfff52');
    ridge([[0,520],[141,579],[267,597],[431,683],[555,704],[789,747],[1000,808],[1440,740]],42,'#112362','#3549ad','#92a0ff30');
    ridge([[0,735],[183,777],[370,802],[582,841],[798,770],[905,740],[1090,671],[1248,626],[1386,559],[1440,550]],51,'#172767','#122465','#496ee52b');
    ridge([[0,655],[205,707],[334,782],[520,835],[675,858],[903,841],[1150,801],[1440,680]],46,'#0c1d4b','#08103a',null);
    const p=c.getImageData(0,0,w,h);
    for(let i=0;i<p.data.length;i+=4){let a=(rand()-.5)*11; for(let j=0;j<3;j++)p.data[i+j]+=a}
    c.putImageData(p,0,0);
  },[]);
  return <canvas ref={ref} width="1440" height="900"/>;
}
function Dock(){
 return <svg viewBox="0 0 356 56" className="dock">
   <defs><clipPath id="circle"><circle cx="28" cy="28" r="25"/></clipPath></defs>
   <g clipPath="url(#circle)"><circle cx="28" cy="28" r="26" fill="#f7f8ff"/><path fill="#5eabff" d="M2 16h24l5 5h24v25H2z"/><path fill="#246aef" d="M3 24h50v20H3z"/></g>
   <g transform="translate(75)"><circle cx="28" cy="28" r="25" fill="#f5fbff"/><circle cx="28" cy="28" r="19" fill="#1164db"/><path d="M37 15l-6 17-12 9 5-19z" fill="#fff"/><path d="M37 15l-6 17-7-10z" fill="#fa6651"/></g>
   <g transform="translate(150)"><circle cx="28" cy="28" r="25" fill="#fff"/>{['#ed5e52','#f7aa28','#47b972','#5c7aff'].map((color,i)=><path key={i} transform={'rotate('+90*i+' 28 28)'} fill={color} d="M28 28V8a10 10 0 0 0 0 20"/>)}</g>
   <g transform="translate(225)"><circle cx="28" cy="28" r="25" fill="#41be9a"/><path d="M18 38a6 5 0 1 0 6-5V21l11-3v12a6 5 0 1 0 3 5V12l-17 5v16q-3 0-3 5" fill="white"/></g>
   <g transform="translate(300)"><circle cx="28" cy="28" r="25" fill="#eef1fb"/><rect x="10" y="16" width="36" height="25" rx="6" fill="#40496b"/><circle cx="28" cy="28" r="11" fill="#222945" stroke="#818aaf" strokeWidth="3"/><circle cx="30" cy="26" r="4" fill="#4568ce"/><circle cx="41" cy="20" r="2" fill="#ffb56e"/></g>
 </svg>
}
export default function Tablet(){
 return <div className="product" aria-label="小天才平板桌面插画，实机图片见下方对比" role="img">
 <div className="shadow"/>
 <div className="device">
   <div className="tablet-panel" aria-hidden="true">
     <Landscape/>
     <svg viewBox="0 0 800 500" className="indicators" fill="white">
       <text x="38" y="128" fontWeight="300" fontSize="78" letterSpacing="-3">17:26</text>
       <text x="44" y="162" fontSize="16" fontWeight="500" letterSpacing=".8">12月24日　星期四</text>
       <path d="M733 18q9-7 18 0l-9 10Z"/><path d="M760 15h4v2h2v12h-8V17h2Z"/>
       <rect x="337" y="483" width="126" height="4" rx="2"/>
     </svg>
     <Dock/>
   </div>
 </div></div>
}
