(()=>{
const $=s=>document.querySelector(s);
const fmt=n=>Math.round(n).toLocaleString('en-US');
const nav=$('#nav');if(nav)addEventListener('scroll',()=>nav.classList.toggle('scrolled',scrollY>40),{passive:true});

/* operator (mount before reveals so its nodes exist) */
if($('#opMini')&&window.MotivOperator)MotivOperator.mount($('#opMini'),{compact:true});
if($('#opFull')&&window.MotivOperator)MotivOperator.mount($('#opFull'),{compact:false});

/* STEPS */
const S=[
 ['intake','The car comes in for service','A customer drops off for an oil change. Nobody on your team lifts a finger.','Service lane',`<div class="k">In for service <span>7:42 AM</span></div><div class="t">Maria Alvarez · 2021 Toyota RAV4 XLE</div><div class="r">Miles<b>38,410</b></div>`],
 ['vin','We know what it\u2019s worth','Before her coffee is poured, MotivOS has a fair value range for her car.','Value ready',`<div class="k">What it\u2019s worth <span>today</span></div><div class="t" style="font-size:22px;font-weight:500">$19,400 – $21,200</div><div class="r">Cost so far<b>$0</b></div>`],
 ['yes1','One friendly text','A short, polite message: would she consider an offer while the car is here?','First yes',`<div class="k">Text <span>7:51 AM</span></div><div class="bub">While your RAV4 is in for service, would you consider an offer on it? No pressure.</div><div class="bub me">Sure, what\u2019s it worth?</div>`],
 ['yes2','She wants the number','She sees the range and books a 10-minute appraisal while she waits.','Second yes',`<div class="k">Text <span>7:53 AM</span></div><div class="bub">Roughly $19,400 to $21,200. Quick appraisal while you wait?</div><div class="bub me">Yes, let\u2019s do it.</div>`],
 ['hotlead','Your salesperson gets the call','Within 60 seconds: her name, the car, the range and her payoff. Ready to talk.','Your team',`<div class="k">Ready to talk <span>54 sec after yes</span></div><div class="t">Maria Alvarez · RAV4 XLE</div><div class="r">Range<b>$19.4K – $21.2K</b></div><div class="r">Loan payoff<b>$11,850</b></div>`],
 ['deal','Equity on the table','Offer minus payoff is money toward her next car. Your salesperson shows it in plain numbers.','Equity',`<div class="k">Her equity <span>shown at the desk</span></div><div class="r">Your offer<b>$20,300</b></div><div class="r">Loan payoff<b>\u2212 $11,850</b></div><div class="r">Toward her next car<b style="color:#5eead4">$8,450</b></div>`],
 ['outcome','Two deals from one visit','You buy a clean car from your own customer and sell her the next one.','Gross',`<div class="k">One service visit <span>same day</span></div><div class="r">Used car bought<b>$20,300</b></div><div class="r">Est. gross on resale<b>$3,500</b></div><div class="r">New car sold<b>Yes</b></div>`]];
const frame=$('#stageFrame'),list=$('#steps');
if(frame&&list){
 S.forEach((s,i)=>{const im=document.createElement('img');im.className='ph'+(i?'':' on');im.src=`assets/img/${s[0]}.webp`;im.alt='';im.loading=i?'lazy':'eager';frame.appendChild(im);
  const ui=document.createElement('div');ui.className='ui'+(i?'':' on');ui.innerHTML=s[4];frame.appendChild(ui);
  const li=document.createElement('li');li.className='step'+(i?'':' act');li.innerHTML=`<div class="n">${String(i+1).padStart(2,'0')} / ${String(S.length).padStart(2,'0')}</div><h3>${s[1]}</h3><p>${s[2]}</p><span class="tag ${i>=4?'h':''}">${s[3]}</span><div class="mcard">${s[4]}</div><img class="mimg" src="assets/img/${s[0]}.webp" alt="${s[1]}" loading="lazy">`;list.appendChild(li)});
 const phs=frame.querySelectorAll('.ph'),uis=frame.querySelectorAll('.ui'),sts=list.querySelectorAll('.step');
 const sio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){const i=[...sts].indexOf(e.target);sts.forEach((x,j)=>x.classList.toggle('act',j===i));phs.forEach((x,j)=>x.classList.toggle('on',j===i));uis.forEach((x,j)=>x.classList.toggle('on',j===i))}}),{rootMargin:'-45% 0px -45% 0px'});
 sts.forEach(s=>sio.observe(s));
}

/* reveals */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});
document.querySelectorAll('.rv').forEach(el=>{const sib=[...el.parentElement.children].filter(c=>c.classList.contains('rv'));el.style.transitionDelay=(sib.indexOf(el)*0.09)+'s';io.observe(el)});
document.querySelectorAll('.hero .rv,.phero .rv').forEach((el,i)=>{el.style.transitionDelay=(0.15+i*0.14)+'s'});
requestAnimationFrame(()=>document.querySelectorAll('.hero .rv,.phero .rv').forEach(el=>el.classList.add('in')));

/* videos */
const hv=$('#heroVid');
if(hv)hv.addEventListener('timeupdate',()=>{if(!hv.duration)return;const left=hv.duration-hv.currentTime;hv.style.opacity=(left<0.9||hv.currentTime<0.25)?0:1});
document.querySelectorAll('video[autoplay]').forEach(v=>{v.muted=true;const p=v.play();p&&p.catch(()=>{})});
const vio=new IntersectionObserver(es=>es.forEach(e=>{const v=e.target;if(!v.autoplay&&v.paused)return;if(e.isIntersecting){if(v.dataset.user!=='paused'){const p=v.play();p&&p.catch(()=>{})}}else v.pause()}),{threshold:0.05});
document.querySelectorAll('video[autoplay]').forEach(v=>vio.observe(v));
const fv=$('#filmVid'),sb=$('#sound');
if(fv&&sb)sb.addEventListener('click',()=>{if(fv.muted){fv.muted=false;fv.loop=false;if(!document.querySelector('.chapters'))fv.currentTime=0;playSafe(fv);$('#soundTxt').textContent='Mute'}else{fv.muted=true;$('#soundTxt').textContent='Sound on'}});

/* WORTH calculator */
const ids=['iRO','iYes','iBuy','iG','iNew'];
if($('#iRO')){
 const calc=()=>{const ro=+$('#iRO').value,y=+$('#iYes').value/100,b=+$('#iBuy').value/100,g=+$('#iG').value,n=+$('#iNew').value/100;
  const cars=ro*y*b,used=cars*g,nw=cars*n*2000,tot=used+nw;
  $('#oRO').textContent=fmt(ro);$('#oYes').textContent=(y*100).toFixed(1).replace('.0','')+'%';$('#oBuy').textContent=Math.round(b*100)+'%';$('#oG').textContent='$'+fmt(g);$('#oNew').textContent=Math.round(n*100)+'%';
  $('#rCars').textContent=fmt(cars);$('#rUsed').textContent='$'+fmt(used);$('#rNew').textContent='$'+fmt(nw);$('#rTot').textContent='$'+fmt(tot);
  $('#fCars').textContent=`${fmt(ro)} × ${(y*100).toFixed(1).replace('.0','')}% × ${Math.round(b*100)}%`;$('#fUsed').textContent=`${fmt(cars)} cars × $${fmt(g)}`;$('#fNew').textContent=`${fmt(cars)} × ${Math.round(n*100)}% × $2,000`;$('#fTot').textContent=`$${fmt(tot*12)} a year`};
 ids.forEach(i=>$('#'+i).addEventListener('input',calc));calc();
}

/* walkthrough chapters */
const playSafe=v=>{const p=v.play();if(p)p.catch(()=>{v.muted=true;const st=$('#soundTxt');if(st)st.textContent='Sound on';v.play().catch(()=>{})})};
const seekTo=(v,t)=>{const go=()=>{try{v.currentTime=t}catch(e){}
  let tries=0;const chk=()=>{if(Math.abs(v.currentTime-t)>1.5&&tries++<4){try{v.currentTime=t}catch(e){}setTimeout(chk,400)}};setTimeout(chk,400)};
 if(v.readyState>=1)go();else{v.preload='auto';v.addEventListener('loadedmetadata',go,{once:true});v.load()}};
document.querySelectorAll('[data-t]').forEach(b=>b.addEventListener('click',()=>{const v=$('#filmVid');if(!v)return;const t=+b.dataset.t;
 v.dataset.user='';v.loop=false;v.muted=false;const st=$('#soundTxt');if(st)st.textContent='Mute';
 document.querySelectorAll('[data-t]').forEach(c=>c.classList.toggle('on',c===b));
 seekTo(v,t);playSafe(v);v.scrollIntoView({behavior:'smooth',block:'center'})}));
const fv2=$('#filmVid'),chs=document.querySelectorAll('[data-t]');
if(fv2&&chs.length)fv2.addEventListener('timeupdate',()=>{let k=0;chs.forEach((c,i)=>{if(fv2.currentTime>=+c.dataset.t-0.2)k=i});chs.forEach((c,i)=>c.classList.toggle('on',i===k))});
})();
