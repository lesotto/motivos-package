(()=>{
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const $=s=>document.querySelector(s);
const nav=$('#nav');addEventListener('scroll',()=>nav.classList.toggle('scrolled',scrollY>40),{passive:true});

/* reveals */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});
document.querySelectorAll('.rv').forEach((el,i)=>{const p=el.parentElement;const sib=[...p.children].filter(c=>c.classList.contains('rv'));el.style.transitionDelay=(sib.indexOf(el)*0.09)+'s';io.observe(el)});
document.querySelectorAll('.hero .rv').forEach((el,i)=>{el.style.transitionDelay=(0.15+i*0.14)+'s'});
requestAnimationFrame(()=>document.querySelectorAll('.hero .rv').forEach(el=>el.classList.add('in')));

/* hero loop crossfade */
const hv=$('#heroVid');
hv.addEventListener('timeupdate',()=>{if(!hv.duration)return;const left=hv.duration-hv.currentTime;hv.style.opacity=(left<0.9||hv.currentTime<0.25)?0:1});
document.querySelectorAll('video[autoplay]').forEach(v=>{v.muted=true;const p=v.play();p&&p.catch(()=>{})});
/* pause offscreen bg videos */
const vio=new IntersectionObserver(es=>es.forEach(e=>{const v=e.target;if(e.isIntersecting){const p=v.play();p&&p.catch(()=>{})}else v.pause()}),{threshold:0.05});
document.querySelectorAll('video').forEach(v=>vio.observe(v));

/* film sound */
const fv=$('#filmVid'),sb=$('#sound');
sb.addEventListener('click',()=>{if(fv.muted){fv.muted=false;fv.currentTime=0;fv.loop=false;fv.play();$('#soundTxt').textContent='Mute';sb.setAttribute('aria-label','Mute')}else{fv.muted=true;$('#soundTxt').textContent='Sound on';sb.setAttribute('aria-label','Turn sound on')}});

/* NETWORK */
const ins=[['DMS repair orders','live'],['NHTSA VIN + recalls','free'],['Local market comps','free'],['Store appraisals','free'],['KBB / Cox','after yes'],['Experian history','after yes']];
const outs=[['CRM lead','write-back'],['Salesperson phone','60 sec'],['Audit trail','every action'],['Insights','spend + outcomes']];
const svg=$('#netSvg'),NS='http://www.w3.org/2000/svg',W=1200,H=560,C={x:600,y:280};
const labels=$('#netLabels');const outBox=document.createElement('div');outBox.className='net-labels outs';
const paths=[];
function mk(t,a){const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);svg.appendChild(e);return e}
const defs=mk('defs',{});defs.innerHTML='<linearGradient id="gl" x1="0" x2="1"><stop offset="0" stop-color="#5eead4" stop-opacity=".05"/><stop offset=".5" stop-color="#5eead4" stop-opacity=".45"/><stop offset="1" stop-color="#5eead4" stop-opacity=".05"/></linearGradient><radialGradient id="pg"><stop offset="0" stop-color="#fff"/><stop offset=".35" stop-color="#5eead4"/><stop offset="1" stop-color="#5eead4" stop-opacity="0"/></radialGradient>';
ins.forEach((d,i)=>{const y=50+i*(460/(ins.length-1));const p=mk('path',{d:`M240 ${y} C 420 ${y}, 440 ${C.y}, ${C.x-90} ${C.y}`,fill:'none',stroke:'url(#gl)','stroke-width':1.2});
 const l=document.createElement('div');l.className='nl in';l.style.top=(y/H*100)+'%';l.innerHTML=`<span class="s"></span>${d[0]} <small>${d[1]}</small>`;labels.appendChild(l);paths.push({p,l,dir:'in',paid:i>=4})});
outs.forEach((d,i)=>{const y=110+i*(340/(outs.length-1));const p=mk('path',{d:`M${C.x+90} ${C.y} C 760 ${C.y}, 780 ${y}, 980 ${y}`,fill:'none',stroke:'url(#gl)','stroke-width':1.2});
 const l=document.createElement('div');l.className='nl out';l.style.top=(y/H*100)+'%';l.innerHTML=`<span class="s"></span>${d[0]} <small>${d[1]}</small>`;outBox.appendChild(l);paths.push({p,l,dir:'out'})});
$('.net').appendChild(outBox);
paths.forEach(o=>o.len=o.p.getTotalLength());
const parts=[];let netOn=false;
function spawn(o){const c=mk('circle',{r:o.paid?3.2:2.6,fill:o.paid?'#fbbf24':'url(#pg)'});if(!o.paid)c.setAttribute('r',5);parts.push({o,c,t:0,sp:0.0035+Math.random()*0.003})}
let last=0,acc=0;
function tick(ts){const dt=Math.min(50,ts-(last||ts));last=ts;
 if(netOn){acc+=dt;if(acc>260){acc=0;const pool=paths.filter(p=>p.dir==='in');const o=Math.random()<0.6?pool[Math.floor(Math.random()*pool.length)]:paths[6+Math.floor(Math.random()*4)];spawn(o)}}
 for(let i=parts.length-1;i>=0;i--){const q=parts[i];q.t+=q.sp*dt/16;if(q.t>=1){q.c.remove();parts.splice(i,1);if(q.o.dir==='out'){q.o.l.classList.add('ping');setTimeout(()=>q.o.l.classList.remove('ping'),500)}continue}
  const pt=q.o.p.getPointAtLength((q.o.dir==='in'?q.t:q.t)*q.o.len);q.c.setAttribute('cx',pt.x);q.c.setAttribute('cy',pt.y);q.c.setAttribute('opacity',Math.sin(q.t*Math.PI))}
 if(netOn&&!RM)requestAnimationFrame(tick);else last=0}
new IntersectionObserver(es=>{const v=es[0].isIntersecting;if(v&&!netOn){netOn=true;if(!RM)requestAnimationFrame(tick)}else if(!v)netOn=false}).observe($('.net'));
setInterval(()=>{paths.filter(p=>p.dir==='in').forEach(p=>{if(Math.random()<.35){p.l.classList.add('ping');setTimeout(()=>p.l.classList.remove('ping'),420)}})},900);

/* TICKER */
const names=['M. Alvarez','R. Chen','D. Okafor','S. Patel','J. Whitaker','L. Moreno','K. Brooks','A. Nguyen','T. Hale','P. Romero'];
const cars=['2021 Toyota RAV4 XLE','2020 Honda Accord EX','2022 Ford F-150 XLT','2019 Subaru Outback','2021 Jeep Grand Cherokee','2020 Chevrolet Tahoe LT','2022 Hyundai Tucson','2021 Mazda CX-5'];
const flows=[
 (r,n,c)=>[`RO-${r} picked up · ${c}`,'$0.00'],
 (r,n,c)=>[`RO-${r} free screen · consent, recalls, odometer`,'$0.00'],
 (r,n,c)=>[`RO-${r} stopped · opted out of texts`,'stop'],
 (r,n,c)=>{const lo=14+Math.floor(Math.random()*20);return[`RO-${r} preliminary value · ${c}`,`$${lo},${Math.random()<.5?'200':'800'}–$${lo+3},${Math.random()<.5?'100':'600'}`]},
 (r,n,c)=>[`RO-${r} text 1 sent to ${n}`,'consent ✓'],
 (r,n,c)=>[`RO-${r} ${n} replied yes`,'Yes #1'],
 (r,n,c)=>[`RO-${r} KBB + Experian pulled`,'$3.00'],
 (r,n,c)=>[`RO-${r} ${n} booked appraisal`,'Yes #2'],
 (r,n,c)=>[`RO-${r} hot lead → salesperson`,`${42+Math.floor(Math.random()*16)} s`],
 (r,n,c)=>[`RO-${r} written to CRM · audit sealed`,'logged'],
 (r,n,c)=>[`RO-${r} stopped · title flag, sent to a person`,'stop']];
const tk=$('#ticker');let ro=486150,cRO=1284,cStop=571,cLead=37,cSave=1713,step=0;
const fmt=n=>n.toLocaleString('en-US');
function ev(){const i=step%flows.length;if(i===0)ro+=Math.floor(3+Math.random()*9);
 const [t,v]=flows[i](ro,names[(ro+i)%names.length],cars[ro%cars.length]);step++;
 const d=new Date();const li=document.createElement('li');
 li.innerHTML=`<time>${d.toLocaleTimeString('en-US',{hour12:false})}</time><span>${t}</span><span class="v ${v==='stop'?'stop':''}">${v==='stop'?'stopped · $0':v}</span>`;
 tk.prepend(li);while(tk.children.length>9)tk.lastChild.remove();
 if(i===0)cRO+=1;if(v==='stop'){cStop+=1;cSave+=3}if(i===8)cLead+=1;if(i===1&&Math.random()<.6)cSave+=3;
 $('#cRO').textContent=fmt(cRO);$('#cStop').textContent=fmt(cStop);$('#cLead').textContent=fmt(cLead);$('#cSave').textContent='$'+fmt(cSave)}
for(let k=0;k<6;k++)ev();setInterval(ev,RM?4000:1700);

/* STEPS */
const S=[
 ['connect','Connect & approve','Your admin connects the DMS, CRM, texting and data licenses through one guarded gateway, and approves every permission.','Setup, once',`<div class="k">Permissions <span>admin approval</span></div><div class="r">DMS repair orders<b>Approved</b></div><div class="r">CRM write-back<b>Approved</b></div><div class="r">KBB / Experian<b>Your license</b></div>`],
 ['intake','Service intake','A customer drops off for service. The repair order lands, and an agent starts working it at once. Advisors change nothing.','Automatic',`<div class="k">RO-486154 <span>picked up 07:42</span></div><div class="t">2021 Toyota RAV4 XLE · 38,410 mi</div><div class="r">Advisor work added<b>None</b></div>`],
 ['vin','Free checks, preliminary value','VIN decode, open recalls, odometer consistency and local comps run first. They build a value range for $0.','$0 data spend',`<div class="k">Preliminary value <span>free sources</span></div><div class="t" style="font-size:22px;font-weight:500">$18,950 – $21,850</div><div class="r">Paid data used<b>$0.00</b></div>`],
 ['safety','Four safety stops','Consent, opt-outs, title flags and high-value rules are checked before the AI writes a single word.','Guardrails',`<div class="k">Safety stops <span>all clear</span></div><div class="r">Texting consent<b>✓</b></div><div class="r">Not opted out<b>✓</b></div><div class="r">Title clean · under $100K<b>✓</b></div>`],
 ['yes1','Yes #1','A short, honest text asks if they would consider an offer while the car is in service. STOP always works.','Customer reply',`<div class="k">Text thread <span>consent ✓</span></div><div class="bub">While your RAV4 is in for service, would you like a no-pressure offer on it?</div><div class="bub me">Sure, what’s it worth?</div>`],
 ['yes2','Paid pull, then Yes #2','Only now do KBB and Experian run. The customer gets a range and books a quick in-person appraisal.','Paid after interest',`<div class="k">Qualified pull <span>after yes</span></div><div class="r">KBB + Experian<b>$3.00</b></div><div class="bub me">Saturday at 10 works.</div>`],
 ['hotlead','60-second hot lead','A two-yes seller goes to a salesperson’s phone with the vehicle, the range and the history. This is where your people step in.','Your team',`<div class="k">Hot lead <span>54 s after yes</span></div><div class="t">M. Alvarez · 2021 RAV4 XLE</div><div class="r">Appraisal<b>Sat 10:00</b></div><div class="r">Range<b>$19.4K – $21.2K</b></div>`],
 ['deal','Close & outcomes','The appraisal closes the number. Payoff and equity flow in, and every step is written to the audit trail and the insights view.','On record',`<div class="k">Outcome <span>audit sealed</span></div><div class="r">Acquired<b>$20,600</b></div><div class="r">Paid data for this deal<b>$3.00</b></div><div class="r">Decisions logged<b>100%</b></div>`]];
const frame=$('#stageFrame'),list=$('#steps');
S.forEach((s,i)=>{const im=document.createElement('img');im.className='ph'+(i?'':' on');im.src=`assets/img/${s[0]}.webp`;im.alt='';im.loading=i?'lazy':'eager';frame.appendChild(im);
 const ui=document.createElement('div');ui.className='ui'+(i?'':' on');ui.innerHTML=s[4];frame.appendChild(ui);
 const li=document.createElement('li');li.className='step'+(i?'':' act');li.innerHTML=`<div class="n">${String(i+1).padStart(2,'0')} / 08</div><h3>${s[1]}</h3><p>${s[2]}</p><span class="tag ${i===6?'h':''}">${s[3]}</span><img class="mimg" src="assets/img/${s[0]}.webp" alt="${s[1]}" loading="lazy">`;list.appendChild(li)});
const phs=frame.querySelectorAll('.ph'),uis=frame.querySelectorAll('.ui'),sts=list.querySelectorAll('.step');
const sio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){const i=[...sts].indexOf(e.target);sts.forEach((x,j)=>x.classList.toggle('act',j===i));phs.forEach((x,j)=>x.classList.toggle('on',j===i));uis.forEach((x,j)=>x.classList.toggle('on',j===i))}}),{rootMargin:'-45% 0px -45% 0px'});
sts.forEach(s=>sio.observe(s));

/* CALC */
const iRO=$('#iRO'),iRep=$('#iRep');
function calc(){const r=+iRO.value,p=+iRep.value/100;const A=r*3,St=r*.45*p*3,D=A-St;
 $('#oRO').textContent=fmt(r);$('#oRep').textContent=Math.round(p*100)+'%';
 $('#oA').textContent='$'+fmt(Math.round(A));$('#oS').textContent='$'+fmt(Math.round(St));$('#oD').textContent='$'+fmt(Math.round(D));
 $('#fA').textContent=`${fmt(r)} × $3.00`;$('#fS').textContent=`${fmt(r)} × 45% × ${Math.round(p*100)}% × $3.00`;$('#fD').textContent=`${Math.round(D/A*100)}% less paid data`}
iRO.addEventListener('input',calc);iRep.addEventListener('input',calc);calc();
})();
