import {useState,useRef} from 'react';
import {Icon} from './ui';

const questions=[
 ['原厂软件版本',['V1.1.8_220730','其他版本','不清楚']],
 ['引导程序（Bootloader）',['已解锁','未解锁','不清楚']],
 ['可用的电脑',['Mac','其他电脑','不清楚']]
];
export function identify(raw){
 const code=raw.normalize('NFKC').trim().toUpperCase().replace(/\s+/gu,'');
 if(!code)return 'empty';
 if(/^((XTC)?PAD)?T1$/.test(code)||code==='小天才T1'||code==='XTCT1')return 'name';
 if(!/^[A-Z0-9][A-Z0-9-]{2,11}$/.test(code)||!/\d/.test(code))return 'invalid';
 return code==='P2002AC'?'match':'other';
}
const messages={
 name:['还需要具体型号','T1 是设备名称。请在「关于设备」里找「型号」一行，例如 P2002AC。'],
 other:['型号与实测机不同','目前只实测过 P2002AC。请勿照此操作，也不建议为这台设备购买工具。'],
 invalid:['请核对型号格式','只填「型号」一行的字母和数字，例如 P2002AC。请勿填写序列号、账号或地址。']
};
export function Check(){
 const [raw,type]=useState(''),[status,show]=useState('empty');
 const [values,pick]=useState([-1,-1,-1]);
 const input=useRef(null),ready=identify(raw)!=='empty',match=status==='match';
 function checkModel(event){
   event.preventDefault();
   const kind=identify(raw);
   if(kind==='match')type('P2002AC');
   show(kind);
   input.current.blur();
   requestAnimationFrame(()=>{
     const section=input.current?.closest('section');
     if(!section)return;
     const box=section.getBoundingClientRect();
     if(box.bottom>innerHeight || box.top<65)section.scrollIntoView({block:'start'});
   });
 }
 const differences=questions.map(([title],k)=>values[k]===1?title:null).filter(Boolean);
 const complete=values.every(v=>v===0);
 let advice='再核对下面三项。不确定时选「不清楚」，无需重启或连接平板。';
 if(differences.length)advice= differences.join('、')+'与实测条件不同。请停留在试读阶段，暂不建议购买或刷写。';
 else if(complete)advice='所填条件与记录一致。仍未验证从原厂直接刷 F2，也没有验证过的原厂恢复方案。建议先离线学习。';
 else if(values.includes(2))advice='还有条件未确认。请勿凭设备名称或开机画面判断已解锁，暂不建议购买或刷写。';
 return <section className="wrap check" id="check" aria-labelledby="checktitle">
   <div className="checkbox">
    <div className="checkrow">
     <div className="checkintro">
       <div className="scan"><Icon name="scan" size={29}/></div>
       <div><h2 id="checktitle">型号自查</h2><p id="locate">打开平板「设置 → 关于设备」，查看「型号」一行。</p></div>
     </div>
     <form onSubmit={checkModel}>
       <input ref={input} inputMode="text" autoCapitalize="characters" spellCheck="false" autoComplete="off" aria-label="平板型号" aria-describedby="locate note" aria-invalid={status==='invalid'||status==='name'} placeholder="输入型号，如 P2002AC" value={raw} onChange={e=>{type(e.target.value);show('empty');pick([-1,-1,-1])}}/>
       <button className="btn dark" disabled={!ready}>立即核对 <Icon name="arrow"/></button>
     </form>
    </div>
    <div aria-live="polite">
      {status!=='empty'&&<div className="results reveal">
        <div className="resrow">
         <h3 className={match?'match':'warn'}><Icon name={match?'check':'info'} size={21}/>{match?'型号与实测机一致':messages[status][0]}</h3>
         <button className="plain" onClick={()=>{show('empty');type('');pick([-1,-1,-1]);input.current.focus()}}>重新填写</button>
        </div>
        <p className={differences.length?'warn':''}>{match?advice:messages[status][1]}</p>
        {match&&<><div className="questions">
          {questions.map(([title,choices],k)=><fieldset key={title}><legend>{title}</legend>
            <div>{choices.map((label,i)=><label key={i} className={values[k]===i?'chosen':''}><input type="radio" name={'cond'+k} checked={values[k]===i} onChange={()=>pick(values.map((v,n)=>n===k?i:v))}/>{label}</label>)}</div>
          </fieldset>)}
        </div>
        <p className="mini">实测机的原系统为 CareMe OS。这里的解锁与屏幕锁无关。只有一台设备验证过从 E1 升到 F2。</p></>}
      </div>}
    </div>
   </div>
   <div className="checknote" id="note"><Icon name="shield" size={15}/>仅在本机核对，不上传或保存输入内容。无需填写序列号。</div>
 </section>
}
