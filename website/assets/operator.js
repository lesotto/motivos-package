/* MotivOS operator — shared by the home page (compact) and /operator (full). Synthetic demo data. */
(function(){
const fmt=n=>'$'+Math.round(n).toLocaleString('en-US');
const LEADS=[
 {id:'RO-486154',name:'Maria Alvarez',car:'2021 Toyota RAV4 XLE',mi:'38,410',store:'Toyota',st:'hot',t:'2 min ago',lo:19400,hi:21200,pay:11850,retail:24900,recon:1100,rep:'Chris M.',th:[['us','Hi Maria, while your RAV4 is in for service, would you consider an offer on it? No pressure.'],['them','Sure, what is it worth?'],['us','Based on its condition and miles, roughly $19,400 to $21,200. Want a quick 10-minute appraisal while you wait?'],['them','Yes, let\u2019s do it.']]},
 {id:'RO-486161',name:'Derek Okafor',car:'2020 Chevrolet Tahoe LT',mi:'52,900',store:'Chevrolet',st:'hot',t:'9 min ago',lo:36800,hi:40100,pay:29400,retail:45500,recon:1600,rep:'Ana R.',th:[['us','Hi Derek, your Tahoe is in good hands today. Ever thought about trading up? We could make you an offer.'],['them','Maybe. Depends on the number.'],['us','Estimated range is $36,800 to $40,100. Can we take a quick look before you pick it up?'],['them','Ok, I\u2019m here until 3.']]},
 {id:'RO-486170',name:'Sofia Patel',car:'2022 Honda CR-V EX',mi:'21,300',store:'Honda',st:'booked',t:'Today 11:40',lo:25900,hi:28200,pay:17200,retail:31400,recon:800,rep:'Chris M.',slot:'Today 4:00 PM',th:[['us','Hi Sofia, would you consider selling your CR-V? We are short on low-mile ones.'],['them','Interesting. What range?'],['us','About $25,900 to $28,200. Want to stop by for a quick appraisal?'],['them','Today at 4 works.']]},
 {id:'RO-486177',name:'James Whitaker',car:'2019 Ford F-150 XLT',mi:'61,750',store:'Ford',st:'hot',t:'14 min ago',lo:27300,hi:29900,pay:31800,retail:34200,recon:1400,rep:'Ana R.',th:[['us','Hi James, trucks like your F-150 are in demand right now. Open to an offer?'],['them','Yeah, I still owe a bit on it though.'],['us','No problem, we handle the payoff. Range is about $27,300 to $29,900.'],['them','Ok, let\u2019s talk.']]},
 {id:'RO-486183',name:'Lena Moreno',car:'2021 Jeep Grand Cherokee',mi:'33,100',store:'Jeep',st:'waiting',t:'22 min ago',lo:28100,hi:30600,pay:19900,retail:34900,recon:1200,rep:'Chris M.',th:[['us','Hi Lena, while your Grand Cherokee is in service, would you consider an offer on it?']]},
 {id:'RO-486188',name:'Kevin Brooks',car:'2020 Honda Accord EX',mi:'44,800',store:'Honda',st:'won',t:'Today 9:15',lo:20100,hi:22000,pay:8400,retail:25300,recon:900,rep:'Ana R.',offer:21300,th:[['them','Deal. Can I drive the new Accord home today?'],['us','Absolutely. Paperwork is ready.']]},
 {id:'RO-486192',name:'Aisha Nguyen',car:'2022 Hyundai Tucson SEL',mi:'18,600',store:'Hyundai',st:'waiting',t:'31 min ago',lo:22400,hi:24500,pay:15100,retail:27600,recon:700,rep:'Chris M.',th:[['us','Hi Aisha, your Tucson is in demand. Would you consider an offer while it is in for service?']]},
 {id:'RO-486199',name:'Tom Hale',car:'2018 Subaru Outback',mi:'71,200',store:'Subaru',st:'booked',t:'Today 10:05',lo:17600,hi:19400,pay:0,retail:22300,recon:1300,rep:'Ana R.',slot:'Sat 10:00 AM',th:[['us','Hi Tom, would you consider selling your Outback? It is paid off, so it could go a long way toward a new one.'],['them','Saturday morning?']]},
 {id:'RO-486204',name:'Priya Romero',car:'2021 Mazda CX-5 Touring',mi:'29,900',store:'Mazda',st:'hot',t:'38 min ago',lo:21800,hi:23900,pay:12600,retail:27100,recon:900,rep:'Chris M.',th:[['us','Hi Priya, would you consider an offer on your CX-5 while it is in service?'],['them','Yes, if it\u2019s a fair number.']]},
 {id:'RO-486210',name:'Marcus Chen',car:'2020 Toyota Tacoma TRD',mi:'40,300',store:'Toyota',st:'waiting',t:'44 min ago',lo:31200,hi:33800,pay:22800,retail:37900,recon:1100,rep:'Ana R.',th:[['us','Hi Marcus, Tacomas are our most-asked-for trucks. Would you consider an offer?']]}
];
LEADS.forEach(l=>{if(l.offer==null)l.offer=Math.round((l.lo+l.hi)/2/100)*100});
const TABS=[['hot','Ready to talk'],['booked','Appraisal booked'],['waiting','Waiting on reply'],['won','Bought']];
const PILL={hot:['Ready to talk','p-hot'],booked:['Appraisal booked','p-book'],waiting:['Waiting on reply','p-wait'],won:['Bought','p-won']};

function mount(root,opts){
 opts=opts||{};const compact=!!opts.compact;
 const data=compact?LEADS.filter(l=>['hot','booked'].includes(l.st)||l.id==='RO-486188').slice(0,5):LEADS;
 let tab=compact?null:'hot',sel=data.find(l=>l.st==='hot')||data[0];
 root.innerHTML=`<div class="op">
  <div class="op-kpis">
   <div><b data-k="hot">0</b><span>customers ready to talk</span></div>
   <div><b data-k="booked">0</b><span>appraisals booked</span></div>
   <div><b data-k="eq">$0</b><span>customer equity on the table</span></div>
   <div><b data-k="gross">$0</b><span>gross from cars bought today</span></div>
  </div>
  <div class="op-body">
   <div class="op-list">
    ${compact?'<div class="op-lh">Today\u2019s leads</div>':`<div class="op-tabs" role="tablist">${TABS.map(([k,v])=>`<button role="tab" data-tab="${k}">${v}<em></em></button>`).join('')}</div>`}
    <div class="op-rows"></div>
   </div>
   <div class="op-detail" aria-live="polite"></div>
  </div>
  <div class="op-toast" role="status"></div>
 </div>`;
 const $=s=>root.querySelector(s);
 const toast=m=>{const t=$('.op-toast');t.textContent=m;t.classList.add('on');clearTimeout(t._t);t._t=setTimeout(()=>t.classList.remove('on'),2400)};
 function kpis(){
  const set=(k,v)=>{root.querySelector(`[data-k="${k}"]`).textContent=v};
  set('hot',data.filter(l=>l.st==='hot').length);set('booked',data.filter(l=>l.st==='booked').length);
  set('eq',fmt(data.filter(l=>l.st==='hot'||l.st==='booked').reduce((a,l)=>a+Math.max(0,l.offer-l.pay),0)));
  set('gross',fmt(data.filter(l=>l.st==='won').reduce((a,l)=>a+(l.retail-l.offer-l.recon),0)));
  if(!compact)root.querySelectorAll('[data-tab]').forEach(b=>{b.querySelector('em').textContent=data.filter(l=>l.st===b.dataset.tab).length;b.classList.toggle('on',b.dataset.tab===tab);b.setAttribute('aria-selected',b.dataset.tab===tab)});
 }
 function rows(){
  const list=compact?data:data.filter(l=>l.st===tab);
  $('.op-rows').innerHTML=list.length?list.map(l=>`<button class="op-row${sel&&sel.id===l.id?' on':''}" data-id="${l.id}">
   <span class="op-av">${l.name.split(' ').map(w=>w[0]).join('')}</span>
   <span class="op-who"><b>${l.name}</b><small>${l.car}</small></span>
   <span class="op-r"><span class="pill ${PILL[l.st][1]}">${PILL[l.st][0]}</span><small>${l.t}</small></span></button>`).join(''):'<div class="op-empty">Nothing here right now.</div>';
 }
 function msg(l){const eq=l.offer-l.pay;return eq>0?`Hi ${l.name.split(' ')[0]}, good news: we can offer ${fmt(l.offer)} for your ${l.car.replace(/^\d+ /,'')}. After your loan payoff that is about ${fmt(eq)} toward your next car. Want to come by today?`:l.pay>0?`Hi ${l.name.split(' ')[0]}, we can offer ${fmt(l.offer)} for your ${l.car.replace(/^\d+ /,'')} and we take care of the payoff. Let\u2019s find a payment that works for you. When can you stop by?`:`Hi ${l.name.split(' ')[0]}, we can offer ${fmt(l.offer)} for your ${l.car.replace(/^\d+ /,'')}. When can you stop by?`}
 function detail(){
  const l=sel;if(!l){$('.op-detail').innerHTML='';return}
  const eq=l.offer-l.pay,gross=l.retail-l.offer-l.recon;
  $('.op-detail').innerHTML=`
  <div class="od-h"><div><h3>${l.name}</h3><p>${l.car} \u00b7 ${l.mi} mi \u00b7 ${l.store} store</p></div><span class="pill ${PILL[l.st][1]}">${PILL[l.st][0]}${l.slot&&l.st==='booked'?' \u00b7 '+l.slot:''}</span></div>
  <div class="od-eq">
   <div class="od-big ${eq<0?'neg':''}"><small>${eq<0?'Customer owes more than the car is worth':'Customer equity'}</small><b>${fmt(Math.abs(eq))}${eq<0?' short':''}</b></div>
   <label>Your offer <output>${fmt(l.offer)}</output><input type="range" data-f="offer" min="${l.lo}" max="${l.hi}" step="100" value="${l.offer}"><span class="rg"><span>${fmt(l.lo)}</span><span>${fmt(l.hi)}</span></span></label>
   <label>Loan payoff <output>${fmt(l.pay)}</output><input type="range" data-f="pay" min="0" max="${Math.round(l.hi*1.2/100)*100}" step="100" value="${l.pay}"></label>
   <div class="od-math"><span>${fmt(l.offer)} offer \u2212 ${fmt(l.pay)} payoff</span><span>= ${eq<0?'\u2212':''}${fmt(Math.abs(eq))}</span></div>
   <div class="od-math"><span>Est. resale ${fmt(l.retail)} \u2212 offer \u2212 ${fmt(l.recon)} prep</span><span class="g">${fmt(gross)} your gross</span></div>
  </div>
  <div class="od-th">${l.th.slice(-3).map(([w,t])=>`<div class="bub ${w}">${t}</div>`).join('')}</div>
  ${l.st==='won'?`<div class="od-done">Bought for ${fmt(l.offer)} \u00b7 ${fmt(gross)} gross \u00b7 handled by ${l.rep}</div>`:`
  <div class="od-reach"><div class="od-lbl">Reach back out</div><textarea rows="3" data-f="msg">${msg(l)}</textarea>
   <div class="od-btns"><button class="ob solid" data-a="send">Send text</button><button class="ob" data-a="call">Call ${l.name.split(' ')[0]}</button></div></div>
  <div class="od-next"><div class="od-lbl">Next step</div><div class="od-btns">
   ${['Today 4:00 PM','Tomorrow 10:00 AM','Sat 10:00 AM'].map(s=>`<button class="ob sm${l.slot===s?' on':''}" data-a="book" data-s="${s}">${s}</button>`).join('')}
   <button class="ob sm gold" data-a="won">Mark bought</button></div></div>`}`;
 }
 function all(){kpis();rows();detail()}
 root.addEventListener('click',e=>{
  const tb=e.target.closest('[data-tab]');if(tb){tab=tb.dataset.tab;const f=data.filter(l=>l.st===tab);sel=f[0]||null;all();return}
  const r=e.target.closest('.op-row');if(r){sel=data.find(l=>l.id===r.dataset.id);rows();detail();if(matchMedia('(max-width:900px)').matches)$('.op-detail').scrollIntoView({behavior:'smooth',block:'start'});return}
  const a=e.target.closest('[data-a]');if(!a||!sel)return;const l=sel;
  if(a.dataset.a==='send'){const t=root.querySelector('[data-f="msg"]').value.trim();if(!t)return;l.th.push(['us',t]);l.edited=false;if(l.st==='waiting'){l.st='hot'}toast(`Text sent to ${l.name.split(' ')[0]}`);if(!compact&&l.st!==tab)tab=l.st;all();
    setTimeout(()=>{l.th.push(['them',l.pay>l.offer?'Ok, what would my payment look like?':'Sounds good, I can come by.']);if(sel===l)detail()},1800)}
  if(a.dataset.a==='call')toast(`Calling ${l.name} (demo)`);
  if(a.dataset.a==='book'){l.st='booked';l.slot=a.dataset.s;l.t='Booked';toast(`Appraisal booked: ${a.dataset.s}`);if(!compact)tab='booked';all()}
  if(a.dataset.a==='won'){l.st='won';l.t='Just now';toast(`Bought. ${fmt(l.retail-l.offer-l.recon)} gross added`);if(!compact)tab='won';all()}
 });
 root.addEventListener('input',e=>{const f=e.target.dataset.f;if(!sel||!f)return;
  if(f==='msg'){sel.edited=true;return}
  sel[f]=+e.target.value;const l=sel,eq=l.offer-l.pay,gross=l.retail-l.offer-l.recon;
  e.target.parentElement.querySelector('output').textContent=fmt(l[f]);
  const big=$('.od-big');big.classList.toggle('neg',eq<0);big.querySelector('small').textContent=eq<0?'Customer owes more than the car is worth':'Customer equity';big.querySelector('b').textContent=fmt(Math.abs(eq))+(eq<0?' short':'');
  const m=root.querySelectorAll('.od-math');m[0].innerHTML=`<span>${fmt(l.offer)} offer \u2212 ${fmt(l.pay)} payoff</span><span>= ${eq<0?'\u2212':''}${fmt(Math.abs(eq))}</span>`;
  m[1].innerHTML=`<span>Est. resale ${fmt(l.retail)} \u2212 offer \u2212 ${fmt(l.recon)} prep</span><span class="g">${fmt(gross)} your gross</span>`;
  const ta=root.querySelector('[data-f="msg"]');if(ta&&!l.edited)ta.value=msg(l);kpis()});
 all();
}
window.MotivOperator={mount};
})();
