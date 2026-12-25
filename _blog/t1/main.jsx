import {ASSETS} from './media.mjs';
import {useState,useEffect} from 'react';
import Tablet from './art';
import {Nav,Brand,Afd,Icon,Picture,Viewer,useNumber} from './ui';
import {Check} from './check';

const pics=[
 {id:'rear',alt:'机身背面 · 本次实测的小天才 T1'},
 {id:'refusal',area:'apk',alt:'原厂实拍 · 文件管理拦截本地测试包'},
 {id:'store',alt:'改造后 · 打开应用宝首页'},
 {id:'original',area:'model',alt:'原厂实拍 · 型号 P2002AC，Android 11'},
 {id:'version',alt:'改造后 · 设置页显示 Android 12，另行读取 API 32'},
 {id:'desktop',alt:'改造后 · 安卓桌面'},
 {id:'browser',alt:'改造后 · 联网打开 Android 12L 介绍页'},
 {id:'handwriting',alt:'改造后 · 搜狗输入法手写「大小」'}
];
const comparisons=[
 {label:'应用安装',before:[1,'安装页只有「取消」','我做了一个 8.39 KB 的零权限测试包。文件管理能读出版本和大小，点开却提示去应用商店下载。'],after:[2,'装上应用宝和搜狗输入法','改造后，我测试了第三方应用的安装和卸载，还打开了应用宝，用搜狗手写输入了「大小」。']},
 {label:'系统版本',before:[3,'CareMe OS · Android 11','型号是 P2002AC，原厂软件版本为 V1.1.8_220730。这台机器在首次检查时，引导程序就已解锁。'],after:[4,'LineageOS 19.1 · Android 12L','系统页面显示 Android 12。我又读取了实机的 API 级别，结果为 32，对应 Android 12L。']}
];
const pages=[
 {id:'page1',alt:'封面 · 小天才 T1 刷入 Android 12L',label:'封面与实测条件',sub:'一台平板，四次系统写入'},
 {id:'page2',alt:'目录 · 这份教程能带你走到哪一步',label:'目录与阅读起点',sub:'看清哪些步骤适合自己的设备'},
 {id:'page3',alt:'原厂实拍 · 为什么本地 APK 装不上',label:'本地 APK 为什么装不上',sub:'从只有「取消」的安装页开始'}
];
const faq=[
 ['另一台 P2002AC 可以直接刷 F2 吗？','我只实测了这一台已经解锁的设备，并且是从 E1 升级到 F2。原厂直接刷入 F2 尚未验证。即使型号和软件版本相同，也不能据此判断能成功。'],
 ['能恢复出厂系统吗？','没有验证过能重新装回 CareMe OS 的方案。恢复出厂设置会清除用户数据，不能找回已经替换的系统。需要保留资料或继续使用原厂服务，请停在试读阶段。'],
 ['需要什么电脑和文件？','手册按 Mac 编写，需要 Python 3.9 或更高版本，建议预留 6 GB 空间。指定的 LineageOS 19.1 底包需向社区作者自行下载。不提供成品 ROM、原厂固件、解锁、代刷或一对一指导。'],
 ['还有哪些功能没有测过？','这台机器上测过联网、安装和卸载测试应用、扬声器、前后相机预览、自动旋转，以及接线状态下的两轮休眠唤醒。拍照录像、长时间待机和其他机型的表现都没有验证。'],
 ['如何拿到完整手册？','在 NeoLu 的爱发电主页找到「小天才 T1 刷入 Android 12L」商品，先私信确认收件方式，再按商品一次购买。核单后人工交付，解压密码另发。无需开通月度赞助。']
];

function Hero({show}){
 return <div className="hero"><div className="wrap herogrid">
   <div className="herotext">
      <div className="eyebrow"><i/>旧物改造<span/>实机手记</div>
      <h1>小天才 <b>T1</b><br/>刷入 <em>Android 12L</em></h1>
      <p>前两次刷完，平板反复重启。第三次搜不到 Wi-Fi。<br className="widedesk"/>第四次，这台闲置的平板终于能上网、装应用了。</p>
      <div className="ctas">
        <a href="#read" className="btn primary"><Icon name="book" size={20}/>免费试读 3 页</a>
        <a href="#check" className="btn subtle">核对我的型号 <Icon name="down" size={17}/></a>
      </div>
      <div className="byline"><span>P2002AC</span><i/>LineageOS 19.1<i/>Mac 实测</div>
   </div>
   <div className="visual">
     <div className="mesh"/><Tablet/>
     <div className="figure"><span>桌面示意图</span><button onClick={()=>show(0)}><Icon name="photo" size={16}/>查看实机照片<Icon name="arrow" size={15}/></button></div>
   </div>
 </div></div>
}
function Compare({show}){
 const [active,choose]=useNumber('pair',comparisons.length);
 const pair=comparisons[active];
 return <section id="compare" className="wrap section" aria-labelledby="cmp-title">
   <div className="sectiontop">
     <h2 id="cmp-title">改造前后，实机对比</h2>
     <div className="switch" role="group" aria-label="对比内容">{comparisons.map((c,i)=><button key={i} onClick={()=>choose(i)} aria-pressed={active===i}>{c.label}</button>)}</div>
   </div>
   <p className="storyline">第一次修复后，E1 版能进桌面，Wi-Fi 列表却是空的。升到 F2 后，我在 Mac 上看到了 27 条扫描结果，平板也终于能打开网页了。</p>
   <div className="pair reveal" key={active}>
   {[pair.before,pair.after].map(([id,title,caption],i)=><article key={id} className={i?'after':'before'}>
     <div className="cardhead"><b>{i?'改造后':'改造前'}</b><span>{i?'F2 实机截图':'原厂实拍'}</span></div>
     <button onClick={()=>show(id)} className={'shot shot'+id} aria-label={'放大'+pics[id].alt}><Picture item={pics[id]}/><span className="expand"><Icon name="expand"/></span></button>
     <h3>{title}</h3><p>{caption}</p>
   </article>)}
   </div>
   <div className="strip">{[0,5,6,7].map((id,i)=><button key={id} onClick={()=>show(id)}><div><Picture item={pics[id]}/></div><span>{['机身背面','安卓桌面','Wi-Fi 联网','手写输入'][i]}</span><Icon name="expand" size={15}/></button>)}</div>
   <p className="hint">以上照片和截图均来自同一台 T1，已隐去设备标识。点击图片可放大查看。</p>
 </section>
}
function Reader({open}){
 const [page,setPage]=useNumber('page',3);
 const read=()=>open({items:pages,index:page,select:setPage,heading:'免费试读 · 前三页'});
 return <section id="read" className="reading section"><div className="wrap spread">
  <div className="bookdesc">
   <div className="eyebrow"><i/>图文手册<span/>共 24 页</div>
   <h2>免费试读前三页</h2>
   <p>我把每次失败时看到的画面、做过的判断和最后的实测结果写成了手册。先看看你的平板处在哪一步。</p>
   <div className="chapters" role="group" aria-label="选择试读页">
    {pages.map(({label,sub},i)=><button key={i} onClick={()=>setPage(i)} aria-pressed={i===page}><span>0{i+1}</span><div><b>{label}</b><small>{sub}</small></div><Icon name="next" size={17}/></button>)}
   </div>
   <div className="readbtns">
     <button className="btn primary" onClick={read}><Icon name="expand"/>放大阅读</button>
     <a className="plain" href={ASSETS.pdf} download="小天才T1-免费试读-前三页.pdf"><Icon name="download" size={17}/>下载试读 PDF</a>
   </div>
  </div>
  <div className="reader">
    <button className="page" onClick={read} aria-label={'放大第'+(page+1)+'页'}><div key={page} className="reveal"><Picture item={pages[page]}/></div></button>
    <div className="turn"><button className="iconbtn" aria-label="上一页" onClick={()=>setPage(page-1)} disabled={page===0}><Icon name="prev"/></button>
      <span className="count" aria-live="polite">{page+1} / 3</span>
      <button className="iconbtn" aria-label="下一页" onClick={()=>setPage(page+1)} disabled={page===2}><Icon name="next"/></button></div>
  </div>
 </div></section>
}
function End(){
 return <><section id="faq" className="wrap section faq">
   <div><h2>常见问题</h2><p>仅供有权处置自有设备的成年机主参考。操作可能清空数据或导致无法开机。</p></div>
   <div>{faq.map(([q,a],i)=><details key={i}><summary>{q}<Icon name="plus" size={21}/></summary><p>{a}</p></details>)}</div>
 </section>
 <aside className="wrap end">
   <div><span className="endtag">NeoLu　/　爱发电</span>
   <h2><span>小天才 T1 图文教程</span> <span>＋ F2 修复工具</span></h2>
   <p>含 24 页 PDF、离线网页版、Mac 工具 v1.1 和实机验收表。需自备社区底包。</p>
   <p>仅一台已解锁设备从 E1 升到 F2 有实测记录。原厂直刷、恢复原厂均未验证。</p></div>
   <div className="endbtn"><strong>¥49.90 <small>一次购买</small></strong><Afd>前往爱发电主页</Afd><small>先私信确认收件方式，再下单</small></div>
 </aside>
 <footer className="wrap"><Brand/><a href="/2026/12/21/xtc-t1-android-12l/" className="plain">阅读改造原文</a><a href="#top" className="plain">回到顶部 <Icon name="up" size={16}/></a></footer>
 </>
}
export default function App(){
 const [viewer,open]=useState(null);
 const show=index=>open({items:pics,index,heading:'实机影像 · 小天才 T1'});
 useEffect(()=>{if(/^#(check|read|compare|faq|top)$/.test(location.hash))document.getElementById(location.hash.slice(1))?.scrollIntoView({behavior:'instant'})},[]);
 return <div id="top"><Nav/><main><div className="intro"><Hero show={show}/><Check/></div>
 <Compare show={show}/><Reader open={open}/><End/></main>
 {viewer&&<Viewer data={viewer} onClose={()=>open(null)}/>}</div>
}
