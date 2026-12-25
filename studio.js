'use strict';
const $=id=>document.getElementById(id);
const paths={
 panel:'M4 3h16q1 0 1 1v16q0 1-1 1H4q-1 0-1-1V4q0-1 1-1ZM3 9h18M10 9v12',
 folder:'M3 19V6q0-2 2-2h5l2.5 3H20q2 0 2 2v10q0 1-2 1H4q-1 0-1-1ZM3 11h19',
 sliders:'M3 7h10m4 0h4M3 17h4m4 0h10M17 7a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0ZM12 17a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0Z',
 pencil:'m4 16 12-12a2.8 2.8 0 0 1 4 4L8 20l-5 1zM14 6l4 4',
 reset:'M3 5v6h6M3 11a9 9 0 1 1 2.3 7.3',
 bookmark:'M5.5 21V5q0-2 2-2h9q2 0 2 2v16L12 17z',
 calendar:'M5 5h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V7q0-2 2-2ZM3 10h18M8 3v4m8-4v4M8 14h.1m4 0h.1m4 0h.1M8 17h.1m4 0h.1',
 video:'M4 5.5h10q2 0 2 2v9q0 2-2 2H4q-2 0-2-2v-9q0-2 2-2ZM16 10l6-3.5v11L16 14',
 building:'M4 21V4q0-1 1-1h10q1 0 1 1v17m0-13h4v13M2 21h20M8 7h1m3 0h.3M8 11h1m3 0h.3M8 15h1m3 0h.3M9 21v-3h2v3',
 cut:'M9 6a3 3 0 1 1-6 0 3 3 0 1 1 6 0ZM9 18a3 3 0 1 1-6 0 3 3 0 1 1 6 0ZM8.2 8.2 20 20M8.2 15.8 20 4',
 repeat:'M16 2l4 4-4 4M20 6H8a5 5 0 0 0-5 5v2m5 9-4-4 4-4m-4 4h12a5 5 0 0 0 5-5v-2',
 clock:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0ZM12 7v5l3.5 2',
 picture:'M5 3h14q2 0 2 2v14q0 2-2 2H5q-2 0-2-2V5q0-2 2-2ZM3 17l5-5 4 4 4-5 5 6M15 8a1.4 1.4 0 1 1-2.8 0 1.4 1.4 0 1 1 2.8 0Z',
 bolt:'M14 2 4 14h7l-1 8 10-12h-7z',
 layers:'m12 3 10 5-10 5L2 8zM2 12l10 5 10-5M2 16l10 5 10-5',
 info:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0ZM12 11v5m0-9v.3',
 book:'M4 21V5q0-2 2-2h14v18H6q-2 0-2-2t2-2h14M9 7h6m-6 4h4',
 plus:'M5 12h14M12 5v14',minus:'M5 12h14',close:'M6 6l12 12M18 6 6 18',
 check:'m5 12 4 4L19 6',chevron:'m6 9 6 6 6-6',
 copy:'M10 9h9q2 0 2 2v8q0 2-2 2h-9q-2 0-2-2v-8q0-2 2-2ZM15 5q0-2-2-2H5q-2 0-2 2v9q0 2 2 2',
 file:'M6 2h8l5 5v13q0 2-2 2H6q-2 0-2-2V4q0-2 2-2ZM14 2v6h5M8 12h7m-7 4h7',
 checklist:'m3 6 1.5 1.5L8 4M11 6h10M3 13l1.5 1.5L8 11M11 13h10M4 20h3m4 0h10',
 pie:'M10 3a9 9 0 1 0 11 11H10ZM14 2v8h8a9 9 0 0 0-8-8Z',
 wallet:'M4 6l14-3v4M5 21q-2 0-2-2V7q0-1 2-1h14q2 0 2 2v11q0 2-2 2ZM21 11h-5a2.5 2.5 0 0 0 0 5h5',
 compare:'M3 4v16h18M7 16v-6m5 6V6m5 10v-4',
 trend:'M3 17l7-7 4 4 7-8M15 6h6v6',eye:'M2 12q10-15 20 0-10 15-20 0Zm13 0a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z',
 trash:'M3 6h18m-13 0V3h8v3M5 6l1 15h12l1-15M10 10v7m4 0v7',
 print:'M6 8V3h12v5M6 17H3V8h18v9h-3M6 14h12v7H6Zm11-3h1',
 cloud:'M6 18a5 5 0 0 1 0-10 7 7 0 0 1 13 2 4.2 4.2 0 0 1-1 8M9 16l3 3 5-6',
 settings:'M10 3h4l.7 2.5 2.3 1.3 2.5-.6 2 3.5-1.8 1.8v2.3l1.6 1.6-2 3.3-2.4-.6-2.2 1.1-.6 2.3H10l-.7-2.3-2.2-1.1-2.3.6-2-3.3 1.6-1.6v-2.3L2.6 9.7l2-3.5 2.3.6 2.4-1.3ZM15.5 12a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0Z'
};
function icon(k){return `<svg aria-hidden="true" class="ico" viewBox="0 0 24 24"><path d="${paths[k]}"/></svg>`}
document.querySelectorAll('[data-icon]').forEach(i=>i.innerHTML=icon(i.dataset.icon));
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const currency=(v,dec=true)=>(v<0?'−':'')+'$'+Math.abs(v).toLocaleString('en-US',{minimumFractionDigits:dec&&cents(v)%1!==0?2:0,maximumFractionDigits:dec?2:0});
const time=m=>!m?'0h':(m>=60?Math.floor(m/60)+'h':'')+(m%60?(m>=60?' ':'')+m%60+'m':'');
const word=(n,w,m=w+'s')=>n+' '+(n===1?w:m);
const category=key=>productTypes.findIndex(c=>c[2].includes(key));
let hasStore=true;
function retrieve(k,f){try{return JSON.parse(localStorage.getItem('studio-sample-v1:'+k))??f}catch{hasStore=false;return f}}
function persist(k,v){try{localStorage.setItem('studio-sample-v1:'+k,JSON.stringify(v));hasStore=true;return true}catch{hasStore=false;return false}}
const stored=retrieve('draft',null);
let studio=retrieve('provider','');
let defaults=retrieve('defaults',{}),records=retrieve('saved',[]),d=stored?.d&&scopes[stored.d.key]?stored.d:initial('event',defaults),savedId=stored?.savedId??null;
if(!stored)d.provider=studio;
let timer,storageTimer,editSaveId,printingQuote=false;
function notify(s){$('toast').textContent=s;$('toast').classList.add('visible');clearTimeout(timer);timer=setTimeout(()=>$('toast').classList.remove('visible'),2600)}
function saveDraft(){
 persist('draft',{d,savedId});
 $('status').innerHTML=hasStore?icon('check')+' Draft saved':'Session only';
}
function copyText(s,feedback='Copied'){
 const fallback=()=>{const e=document.createElement('textarea');e.value=s;e.style.cssText='position:fixed;top:0;left:-400px';($('modal').open?$('modal'):document.body).append(e);e.select();let ok=false;try{ok=document.execCommand('copy')}catch{}e.remove();if(ok)notify(feedback);else window.prompt('Select and copy',s)};
 if(navigator.clipboard&&window.isSecureContext)navigator.clipboard.writeText(s).then(()=>notify(feedback),fallback);else fallback()
}
function mosaic(){
 const shades=['#1d331f','#1c4b1f','#256328','#2e7d32','#3f9a45','#4cb548','#6fcf66','#a3e39b','#d6f2d3'];
 const grid=['012234654','002347876','001345764','012243586','001123564','002223353','001234576','000122465','000021342'];
 let blocks='';
 grid.forEach((row,y)=>[...row].forEach((v,x)=>{
  blocks+='<rect x="'+(x*35+125)+'" y="'+(y*22-6)+'" width="36" height="23" fill="'+shades[+v]+'"/>';
 }));
 $('art').innerHTML='<svg viewBox="0 0 420 185" preserveAspectRatio="none">'+blocks+'</svg>';
}
const opts=(arr,val)=>arr.map(([v,s])=>`<option value="${esc(v)}" ${String(v)===String(val)?'selected':''}>${esc(s)}</option>`).join('');
const sel=(id,label,arr)=>`<label class="field">${label}<span class="select"><select data-field="${id}" data-numeric="${typeof d[id]==='number'}">${opts(arr,d[id])}</select></span></label>`;
const num=(id,label,prefix='$',suffix='',max=1000000,min=0,step=.01,v=d[id])=>`<span class="moneybox">${prefix}<input id="${id}" data-field="${id}" aria-label="${esc(label)}" type="number" step="${step}" inputmode="decimal" min="${min}" max="${max}" value="${esc(v)}" ${id==='budget'?'placeholder="Optional"':''}>${suffix}</span>`;
const field=(id,label,...rest)=>`<label class="field">${label}${num(id,label,...rest)}</label>`;
const textField=(id,label,ph='',wide=false)=>`<label class="field ${wide?'wide':''}">${label}<input type="text" maxlength="110" data-field="${id}" value="${esc(d[id])}" placeholder="${esc(ph)}"></label>`;
function slider(k,title,ic,min,max,step=1){
 return `<div class="sliderRow"><label for="${k}"><i>${icon(ic)}</i>${title}</label><input data-field="${k}" id="slide-${k}" type="range" aria-label="Adjust ${title.toLowerCase()}" min="${min}" max="${max}" data-base="${max}" step="${step}" value="${d[k]}"><div class="stepper"><button data-dir="-1" data-key="${k}" aria-label="Decrease ${title.toLowerCase()}">${icon('minus')}</button><input data-field="${k}" id="${k}" type="number" inputmode="${step==1?'numeric':'decimal'}" aria-label="${title}" min="${min}" max="${k==='hours'?24:k==='rounds'?30:k==='days'?90:5000}" step="${step}" value="${d[k]}"><button data-dir="1" data-key="${k}" aria-label="Increase ${title.toLowerCase()}">${icon('plus')}</button></div></div>`
}
function switchLine(k,title,price,inc=false){
 return `<div class="toggleline"><label><input type="checkbox" data-field="${k}" ${d[k]?'checked':''} ${inc?'disabled':''}>${title}</label>${inc?'<span class="muted">Included</span>':num(price,title+' charge')}</div>`
}
function accordion(k,title,ic,body){
 return `<details class="card" id="block-${k}"><summary><span class="iconTile">${icon(ic)}</span><b>${title}</b><span class="summaryText" id="mini-${k}"></span><i>${icon('chevron')}</i></summary><div class="extraBody">${body}</div></details>`
}
function render(){
 const p=scopes[d.key],cat=category(d.key);
 const base=baseDuration(d.key),unit=durationUnit(d.key);
 if(d.length===undefined)d.length=base;
 $('name').textContent=d.title||'new quote';
 $('categories').innerHTML=productTypes.map(([s,ic],i)=>`<button class="${i===cat?'active':''}" data-category="${i}" aria-pressed="${i===cat}">${icon(ic)}<span>${window.innerWidth<=730?['Events','Social','Brand','Editing','Monthly'][i]:s}</span></button>`).join('');
 $('presetBox').innerHTML=`<span class="select"><select aria-label="Project preset" id="preset">${opts(productTypes[cat][2].map(k=>[k,scopes[k].label]),d.key)}</select></span>`;
 $('controls').innerHTML=(!p.edit?slider('days',p.monthly?'Monthly visits':'Shoot days','calendar',1,7)+slider('hours',p.monthly?'Hours per visit':'Hours per day','clock',.5,12,.5):'')+slider('videos',d.key==='ads'?'Original edits':'Edited videos','video',0,12)+(p.edit||d.key==='showroom'||d.key==='classroom'?slider('versions','Extra versions','layers',0,Math.max(20,p.scope[5]+10)):slider('photos','Edited photos','picture',0,100,1))+slider('rounds','Revision rounds','repeat',0,5);
 $('timing').innerHTML=`<div class="timingLabel"><i>${icon('bolt')}</i>Turnaround</div><div class="turns" id="turns"></div>`;
 const styleOptions=[[1,'Standard'],[.7,'Simple cuts · 0.7×'],[1.5,'Motion graphics · 1.5×'],[2,'Advanced edit · 2×']];
 const more=accordion('production','Production & editing','sliders',`<div class="grid">
 ${p.edit?'':field('travel','Round-trip travel per visit','','min',1440,0,1)+field('setup','Setup & breakdown per visit','','min',1440,0,1)}
 ${base?field('length','Max length per original','',unit==='seconds'?'sec':'min',unit==='seconds'?7200:240,1,1):''}
 ${sel('editing','Editing complexity',styleOptions)}
 ${sel('orientation','Delivery format',['Vertical','Horizontal','Square','Mixed formats'].map(a=>[a,a]))}
 ${field('creative','Additional prep & scripting','','hrs',500)}
 ${field('footage','Extra footage review','','hrs',500)}
 ${field('interview','Additional interviews','','',100,0,1)}
 ${field('language','Extra caption languages','','',20,0,1)}
 ${p.edit||['showroom','classroom'].includes(d.key)?field('photos','Edited photos','','',5000,0,1):field('versions','Additional exports','','',5000,0,1)}
 ${field('extraHours','Other work or reporting','','hrs',500)}
 ${p.monthly?field('months','Contract length','','mo',60,1,1):''}
 </div><p class="explain">${base?'The allowance is '+base+' '+unit+' per original. Beyond that, estimated editing time increases in proportion to length. Shorter clips keep the full allowance. ':'This preset combines different lengths. Adjust individual edit hours in Time estimate. '}Count each new story as an edit. Enter alternate sizes, text swaps or cutdowns as extra versions. Count short additional interviews at 30 minutes of editing each. Allow 10 minutes per file per extra caption language. Adjust longer edits under Time estimate.</p>`);
 const crew=accordion('costs','Crew & expenses','wallet',`${p.edit?'':switchLine('crew','Photographer per day','photoCrew')+switchLine('assist','Assistant per day','assistant')}
 <div class="grid">${field('rental','Gear & studio rentals')+field('expenses','Travel & parking costs')+field('editors','Outsourced edits','','',1000,0,1)+field('editor','Cost per outsourced edit')+field('customCost','Other direct costs')+textField('costNote','Internal cost note','e.g. location fee')}</div>
 <p class="explain">Costs pass through once per quote period. If a contractor replaces your editing time, reduce your hours below to match the work you keep.</p>`);
 const usage=accordion('usage','Usage & delivery','layers',`${switchLine('rawOn','Raw footage handoff','raw',p.rawIncluded)}${switchLine('paid','30 days of paid ad use','ads',p.paidIncluded)}
 <div class="grid">${field('otherFee','Additional fee')+textField('feeNote','Client-facing fee label','e.g. exclusivity')+field('due','Standard delivery','','days',120,1,1)+field('rush','48-hour fee')+field('next','Next-day fee')}</div><p class="explain">The example license covers 30 days. Confirm usage, channels and duration for this project. Update the terms in the preview before sharing.</p>`);
 const overrides=accordion('time','Time estimate','clock',`<p class="explain">Sample time estimates for ${p.label}. Override any phase in decimal hours. Clear a value to resume automatic calculations.</p>
 ${phases.map((ph,i)=>`<div class="detailRow"><label for="override-${i}">${ph}</label><span class="muted" id="auto-${i}"></span><span class="moneybox"><input id="override-${i}" data-override="${i}" min="0" max="5000" step=".01" inputmode="decimal" type="number" value="${d.overrides[i]??''}">h</span></div>`).join('')}
 <button class="link" data-action="useAuto">Restore automatic hours</button>
 <div class="hint"><b>Sample workload</b><br>${p.note}</div>`);
 const pricing=accordion('terms','Price & payment','settings',`<div class="grid">${field('rate','Internal hourly target','$','',5000,1)+field('minimum','Base labor minimum')+field('deposit','Booking payment','','%',100)+sel('step','Round up to',[[0,'Exact cents'],[1,'$1'],[5,'$5'],[10,'$10'],[25,'$25'],[50,'$50'],[100,'$100']])+field('extraHour','Extra filming hour')+field('extraCut','Additional original edit')+field('review','Extra review round')}</div>
 <p class="explain">These changes apply to this quote. The labor minimum excludes expenses and additional fees. Choose Rate settings above to change future defaults.</p>`);
 $('additional').innerHTML=more+crew+usage+overrides+pricing;
 $('budgetInput').innerHTML=num('budget','Client budget');
 total();saveDraft();
}
const colors=['#2d5233','#3f9a45','#89c277','#d5ad5a','#58928c','#a37669','#a4ada2'];
function total(){
 const r=estimate(d),p=scopes[d.key];
 for(const k of names){
  const slider=$('slide-'+k);
  if(!slider)continue;
  slider.max=Math.max(+slider.dataset.base,d[k]); slider.value=d[k];
  slider.style.setProperty('--pos',(100*(d[k]-slider.min)/(slider.max-slider.min))+'%');
  const el=$(k);
  if(document.activeElement!==el)el.value=d[k];
  el.parentElement.firstElementChild.disabled=d[k]<=+el.min;
  el.parentElement.lastElementChild.disabled=d[k]>=+el.max;
 }
 const turns=[['standard','Standard',word(d.due,'business day')],['rush','48 hours','+'+currency(d.rush)],['next','Next day','+'+currency(d.next)]];
 const el=$('turns');
 if(!el.childElementCount)el.innerHTML=turns.map(([k,t])=>`<button data-turn="${k}">${t}<small></small></button>`).join('');
 [...el.children].forEach((button,i)=>{const active=d.turn===turns[i][0];button.classList.toggle('selected',active);button.setAttribute('aria-pressed',active);button.lastElementChild.textContent=turns[i][2]});
 $('price').textContent=currency(r.total);$('price').classList.toggle('long',$('price').textContent.length>=8);
 $('price').classList.toggle('huge',$('price').textContent.length>=11);$('per').textContent=p.monthly?'/ mo':'';
 $('mPrice').textContent=currency(r.total)+(p.monthly?' / mo':'');
 $('metrics').innerHTML=`<span>${icon('clock')} ${time(r.totalM)} estimated</span><span title="Amount after direct costs per estimated hour before overhead and tax">${icon('trend')} ${r.hourly===null?'—':currency(r.hourly,false)+'/hr'} after costs</span>`;
 const rows=[['Filming & travel',r.values[1],time(r.actual[1])],['Editing & delivery',r.values[2],time(r.actual[2])],['Planning & admin',r.values[0],time(r.actual[0])],['Package adjustment',r.uplift],['Crew & expenses',r.cost],['Additional fees',r.fees],['Rounding',r.rounding]].map(([s,v,m],i)=>[s,v,m,colors[i]]).filter(a=>a[1]>0);
 $('bar').innerHTML=rows.map(([s,v,m,c])=>`<div title="${s} · ${currency(v)}" style="background:${c};flex:${v} 1 0"></div>`).join('');
 $('amounts').innerHTML=rows.map(([s,v,m,c])=>`<div class="amount"><span><i class="dot" style="background:${c}"></i>${s} ${m?'<small class="mins">'+m+'</small>':''}</span><strong>${currency(v)}</strong></div>`).join('');
 $('payment').innerHTML=`<div class="pay"><span>${d.deposit}% ${p.monthly?'monthly payment':'booking deposit'}</span><strong>${currency(r.deposit)}</strong></div>${p.monthly?'<span class="muted">'+word(d.months,'month')+' · '+currency(r.contract)+' total</span>':''}`;
 $('mini-production').textContent=(d.videos&&d.length?d.length+(durationUnit(d.key)==='seconds'?'s':' min')+' · ':'')+turnStyle(d.editing)+' edit';
 $('mini-costs').textContent=currency(r.cost);$('mini-usage').textContent=currency(r.fees);
 $('mini-time').textContent=(d.overrides.some(v=>v!==null)?'Override · ':'')+time(r.totalM);
 $('mini-terms').textContent=currency(d.rate)+'/hr';
 r.minutes.forEach((m,i)=>{$('auto-'+i).textContent=time(m)+' auto';$('override-'+i).placeholder=(m/60).toFixed(2)});
 const custom=Object.keys(defaults).length>0||d.rate!==rules.rate;
 $('sample').textContent=custom?'My rates':'Sample rates';
 $('sample').setAttribute('aria-label',custom?'Edit my rates':'Customize sample rates');
 $('ref').innerHTML='<i>'+icon('sliders')+'</i><span>'+currency(d.rate)+'/hr · '+(custom?'Current target':'Sample target')+'<small>Personalize your rates and business name</small></span>';
 const budget=$('budgetNote');budget.textContent='';budget.className='';
 $('fits').replaceChildren();
 if(d.budget!==''){
  const diff=cents(r.total-d.budget),available=d.budget-r.cost-r.fees;
  budget.className=diff>0?'warn':'ok';
  budget.textContent=(diff===0?'Matches the budget. ':currency(Math.abs(diff))+(diff>0?' over budget. ':' under budget. '))+(available<0?'Expenses and extras alone exceed the budget.':time(Math.floor(available*60/d.rate))+' available at your target before minimums and rounding.');
 }
 if(d.budget!==''&&d.budget<r.total){
  const opts=budgetOptions(d);
  if(opts.length){
   $('fits').innerHTML='<b>Fit the budget with one change</b>'+opts.map(({k,v,total},i)=>{
    const label={turn:v==='rush'?'Switch to 48 hours':'Use standard delivery',videos:word(v,'original edit'),rounds:word(v,'review round'),versions:word(v,'extra version'),photos:word(v,'edited photo'),hours:word(v,'hour')+' per visit'}[k];
    return '<button data-fit="'+i+'"><span>'+label+'</span><b>'+currency(total)+icon('chevron')+'</b></button>';
   }).join('');
  }else $('fits').textContent='No single suggested change fits. Review the required deliverables and expenses before lowering the price.';
 }
 $('count').textContent=records.length;$('count').hidden=!records.length;
}
function turnStyle(n){return ({1:'Standard',0.7:'Simple',1.5:'Motion',2:'Advanced'})[n]}


function dialog(title,html,buttons='',cl=''){
 $('modal').className=cl;
 $('modalContent').innerHTML=`<div class="dialogTitle"><h2 id="modalTitle">${esc(title)}</h2><button class="x" data-action="close" aria-label="Close">${icon('close')}</button></div><div class="dialogBody">${html}</div>${buttons?'<div class="dialogFoot">'+buttons+'</div>':''}`;
 if(!$('modal').open)$('modal').showModal();
 $('modal').scrollTop=0;
}
function btn(action,label,ic='',style=''){return `<button class="btn ${style}" data-action="${action}">${ic?icon(ic):''}${label}</button>`}
function closeModal(){$('modal').close()}
function line(label,value,cls=''){return `<div class="line ${cls}"><span>${label}</span><span>${value}</span></div>`}
function math(){
 const r=estimate(d),p=scopes[d.key];
 const mins=r.actual.map((m,i)=>line(phases[i]+' <small>· '+time(m)+(d.overrides[i]!==null?' override':'')+'</small>',currency(r.values[i]))).join('');
 const extras=[['Extra coverage',r.extraTime],['Additional edits',r.extraEdits],['Extra review rounds',r.extraReviews],['Additional photos & exports',r.variableWork]].filter(a=>a[1]>0);
 const feeRows=(list)=>list.filter(a=>a[1]>0).map(([n,v])=>line(esc(n),currency(v))).join('');
 const maxed=r.packageFloor>r.target;
 dialog('How the price works',`<h3>Your labor · ${time(r.totalM)}</h3><p class="explain">The quote uses the higher of your estimated labor at ${currency(d.rate)}/hour and the package minimum for this scope.</p>${mins}
 ${line('Time at your target',currency(r.target),'big')}
 <h3>Package minimum</h3><p class="explain">${esc(p.label)} starts with ${p.scope[0]?word(p.scope[0]*p.scope[1],'hour')+' of coverage, ':''}${word(p.scope[2],'original edit')}, ${word(p.scope[3],'photo')}, ${word(p.scope[5],'extra version')} and ${word(p.scope[4],'review round')}. Counts above those allowances increase the minimum. Reducing scope below them leaves the base minimum in place.</p>
 ${line('Base labor minimum',currency(d.minimum))}${feeRows(extras)}${line('Minimum for this scope',currency(r.packageFloor),'big')}
 <div class="hint">${maxed?'The minimum adds <b>'+currency(r.uplift)+'</b> above the time calculation. The breakdown calls this the package adjustment.':'Estimated labor meets or exceeds the minimum, so there is no package adjustment.'} The two figures are never added together.</div>
 <h3>Quote total</h3>${line('Labor',currency(r.labor))}${feeRows([...r.costList,...r.feeList])}${line('Rounding',currency(r.rounding))}${line('Recommended price'+(p.monthly?' per month':''),currency(r.total),'big')}
 <p class="explain">After the entered direct costs, ${currency(r.total-r.cost)} remains for your time, overhead and taxes. Prices are in USD before tax. Extra shooting time is priced at ${currency(d.extraHour)}/hour, additional edits at ${currency(d.extraCut)} each and extra review rounds at ${currency(d.review)} each.</p>
 <h3>Sample project assumptions</h3><p class="explain">${p.note}</p>
 <p class="explain">The starting prices and work hours are invented examples. Use Rate settings for your target and Time estimate for your own hours. Check your actual expenses and payment terms before quoting.</p>`,
 btn('editTerms','Adjust rates','sliders')+btn('preview','Preview quote','file','primary'));
}
function describe(){
 const p=scopes[d.key],a=[],m=p.monthly?' per month':'';
 if(d.days)a.push(word(d.days,'shoot day')+m+' with up to '+word(d.hours,'hour')+' on site each day.');
 else a.push('Editing from organized, client-supplied footage.');
 if(d.videos){
  const kind=({'Short form':'short-form video','Brand film':'brand film','Class videos':'class video','Ad templates':'ad template','Mixed films':'film','YouTube video':'YouTube video','Interview & recap':'edited video'})[d.runtime]||'edited video';
  let spec=({'Short form':'up to 60 seconds each','Class videos':'20–30 minutes each','Ad templates':'15 seconds each','Brand film':'up to 90 seconds each','YouTube video':'up to 20 minutes each'})[d.runtime]||'';
  if(d.length&&d.length!==baseDuration(d.key)){
   const unit=durationUnit(d.key);
   spec='up to '+word(d.length,unit.slice(0,-1))+' each';
  }
  if(d.key==='interviews'&&d.videos===2)spec='one recap and one interview-led edit';
  if(d.key==='celebration'&&d.videos===3)spec='one highlight and two short edits';
  a.push(word(d.videos,d.runtime==='Short form'&&d.length>120?'edited video':kind)+m+(spec?' ('+spec+')':'')+'. '+d.orientation+' delivery.');
 }
 if(d.versions)a.push(word(d.versions,'additional version')+(d.key==='ads'?' with text changes':'')+' for '+word(d.videos+d.versions,'video file')+' total'+m+'.');
 if(d.photos)a.push(word(d.photos,'edited photo')+m+'.');
 if(d.crew)a.push('Dedicated photography coverage included.');
 if(d.assist)a.push('Production assistant included.');
 if(d.interview)a.push(word(d.interview,'additional interview')+'.');
 if(d.creative)a.push('Creative preparation and scripting included.');
 if(d.language)a.push('Captions in '+word(d.language,'additional language')+'.');
 if(d.editing===1.5)a.push('Motion graphics included.');
 if(d.rawOn)a.push('Usable raw footage included.');
 if(d.otherFee)a.push((d.feeNote.trim()||'Additional agreed services')+' included.');
 
 return a.filter(Boolean).join('\n');
}
function termText(){
 const p=scopes[d.key],r=estimate(d);
 const start=p.edit?'receiving organized footage':p.monthly?'the last shoot of each month':'filming';
 const speed=d.turn==='standard'?word(d.due,'business day'):d.turn==='rush'?'48 hours':'24 hours';
 const usage=d.paid?(p.paidIncluded?'Use on the client’s own ad accounts for the agreed campaign.':'Organic use on owned channels and 30 days of paid advertising use.'):'Organic use on the client’s own channels.';
 let bank='';
 if(d.deposit===100)bank=p.monthly?'Payment in full at the start of each month.':'Payment in full at booking.';
 else if(d.deposit===0)bank='Payment on final delivery'+(p.monthly?' each month.':'.');
 else bank=currency(r.deposit)+(p.monthly?' at the start of each month and ':' at booking and ')+currency(r.balance)+' upon final delivery.';
 return ['First delivery within '+speed+' of '+start+'.',d.rounds?word(d.rounds,'consolidated review round')+' included.':'No review rounds included.',usage,bank,(d.days?'Additional filming at '+currency(d.extraHour)+'/hour. ':'')+'Additional review rounds at '+currency(d.review)+' each. Scope changes require approval.'].join('\n')
}
function paper(){
 const p=scopes[d.key],r=estimate(d);
 const paragraphs=[d.client.trim(),[d.location,d.date].filter(Boolean).join(' · ')].filter(Boolean);
 const goodDate=new Date().toLocaleDateString('en-US',{month:'long',day:'numeric',year:'numeric'});
 const html=`<div class="paper"><div class="paperTop"><span><img src="mark.svg" alt="">${esc(d.provider.trim()||"Video production estimate")}</span><span>${goodDate}</span></div><h2>${esc(d.title.trim()||p.label)}</h2>${paragraphs.map(x=>'<p>'+esc(x)+'</p>').join('')}<div class="total">${currency(r.total)} USD${p.monthly?' / month':''} · before tax</div>
 ${p.monthly?'<p>'+word(d.months,'month')+' · '+currency(r.contract)+' total</p>':''}
 <h4>Scope of work</h4><p>${esc(d.details.trim()||describe())}</p><h4>Delivery & terms</h4><p>${esc(d.terms.trim()||termText())}</p></div>`;
 $('paperBox').innerHTML=html;$('printArea').innerHTML=html;
}
function preview(){
 dialog('Client quote',`<div class="grid">
 ${textField('provider','Your business name','Optional',true)+textField('title','Project name',scopes[d.key].label)+textField('client','Prepared for','Client or company')+textField('location','Location','Venue or city')+textField('date','Shoot date','Date or date range')}
 <label class="field wide">Scope of work<textarea rows="4" data-copy="details">${esc(d.details||describe())}</textarea></label>
 <label class="field wide">Delivery and payment terms<textarea rows="5" data-copy="terms">${esc(d.terms||termText())}</textarea></label></div>
 <p class="explain">Review the wording before sharing. Only the estimate below is copied or printed. Changing pricing or scope will regenerate the wording.</p>
 <div id="paperBox"></div>`,btn('copyQuote','Copy text','copy')+btn('print','Print / Save PDF','print','primary'),'preview');
 paper();
}
function configure(){
 const q={...rules,...defaults};
 const setting=(k,l,prefix='$',suffix='',max=100000,min=0)=>`<label class="field">${l}<span class="moneybox">${prefix}<input data-setting="${k}" type="number" value="${q[k]}" min="${min}" max="${max}" step=".01" required>${suffix}</span></label>`;
 dialog('Rate settings',`<p class="explain">Try the sample rates or set your own amounts in USD. Changes apply to the draft and future quotes in this browser. Saved quotes stay unchanged.</p><div class="grid"><label class="field wide">Your business name<input id="studio" type="text" maxlength="100" placeholder="Optional" value="${esc(d.provider||studio)}"></label>
 ${setting('rate','Target per hour','$','',5000,1)+setting('deposit','Booking payment','','%',100)+setting('extraHour','Extra hour')+setting('extraCut','Extra original edit')+setting('review','Additional round')+setting('rush','48-hour rush')+setting('next','Next-day rush')+setting('raw','Raw handoff')+setting('ads','30-day paid usage')+setting('photoCrew','Photographer / day')+setting('assistant','Assistant / day')+setting('editor','Outsourced edit')}
 <label class="field wide">Round up to<span class="select"><select data-setting="step">${opts([[0,'Exact cents'],[1,'$1'],[5,'$5'],[10,'$10'],[25,'$25'],[50,'$50'],[100,'$100']],q.step)}</select></span></label></div><p class="hint">Example amounts are fictional. Include your overhead and earnings goal in your hourly target. Adjust the minimum for each project under Price & payment.</p>`,btn('defaultRates','Restore defaults','','flat')+btn('applyRates','Apply rates','check','primary'));
}
function checklist(){
 const qs=['What should this content accomplish, and who needs to see it?','What is the budget, and which deliverables matter most?','Can you share a reference? Who handles ideas, scripts, shot lists and approvals?','How many visits, hours, venues and simultaneous activities will there be?','How many interviews, people, cameras and finished photos do you need?','How many original stories, run times, formats, languages and versions do you need?','Who supplies footage? How many hours of material need reviewing?','Where will this run? Are paid ads, exclusivity, raw files or project files needed?','When must the work go live? Who will send consolidated feedback and how many times?','Is this a one-time job or recurring work? What response time or reporting is expected?'];
 dialog('Discovery call checklist',qs.map(q=>'<div class="question"><b>'+icon('check')+'</b><span>'+q+'</span></div>').join(''),btn('copyChecklist','Copy questions','copy','primary'))
}
function nameDialog(mode){
 const saving=mode==='save';
 dialog(saving?'Save quote':'Project details',`<div class="grid"><label class="field wide">Quote name<input id="saveName" maxlength="100" value="${esc(d.title||(saving?scopes[d.key].label:''))}" placeholder="e.g. Fall launch event"></label><label class="field wide">Client or company<input id="saveClient" maxlength="100" value="${esc(d.client)}" placeholder="Optional"></label></div>${saving?'<p class="explain">Saved quotes are stored only in this browser. For a portable copy, use Print / Save PDF in Preview quote.</p>':''}`,saving?(savedId?btn('saveNew','Save a copy'):'')+btn('saveNow',savedId?'Update quote':'Save quote','bookmark','primary'):btn('nameNow','Done','check','primary'));
 $('saveName').focus();$('saveName').select();
}
function nameNow(save,asNew){
 d.title=$('saveName').value.trim();d.client=$('saveClient').value.trim();
 if(save){
  if(!d.title)d.title=scopes[d.key].label;
  const id=(!asNew&&savedId)||Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,7);
  const next=[{id,d:JSON.parse(JSON.stringify(d)),at:Date.now()},...records.filter(x=>x.id!==id)];
  if(!persist('saved',next)){window.alert('Storage is unavailable. Use the quote preview to print or copy this estimate.');return}
  records=next;savedId=id;notify('Quote saved in this browser');
 }
 closeModal();$('name').textContent=d.title||'new quote';saveDraft();total()
}
function showPage(page){
 const history=page==='saved';
 $('builder').hidden=history;$('history').hidden=!history;$('mobileTotal').hidden=history;
 $('navBuild').classList.toggle('on',!history);$('navSaved').classList.toggle('on',history);
 if(history)listSaved();
 window.scrollTo(0,0)
}
function listSaved(){
 $('list').innerHTML=records.length?records.map((rec,i)=>{
 const q=rec.d,p=scopes[q.key];return `<section class="card saved"><span class="tile">${icon(productTypes[category(q.key)][1])}</span><div><button class="savedTitle" data-load="${i}">${esc(q.title)}</button><p>${esc([q.client,p.label,new Date(rec.at).toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'})].filter(Boolean).join(' · '))}</p></div><b>${currency(estimate(q).total)}${p.monthly?' / mo':''}</b><button class="btn" data-load="${i}">Open</button><button class="x" aria-label="Duplicate quote" title="Duplicate" data-dup="${i}">${icon('copy')}</button><button class="x danger" aria-label="Delete quote" title="Delete" data-del="${i}">${icon('trash')}</button></section>`
 }).join(''):`<div class="card empty">${icon('folder')}<h2>No saved quotes yet</h2><p class="muted">Save a quote in the builder to reopen or duplicate it here.</p>${btn('builder','Back to builder','','primary')}</div>`;
}


function loadPreset(key,keep=true){
 const old=d;d=initial(key,defaults);d.provider=studio;
 if(keep)for(const k of ['title','provider','client','budget','location','date'])d[k]=old[k];
 if(!keep)savedId=null;
 render()
}
function sync(reset=true){
 if(reset){d.details='';d.terms=''}
 total();
 clearTimeout(storageTimer);storageTimer=setTimeout(saveDraft,190);
}
function changeInput(el,done=false){
 if(el.dataset.copy){
  d[el.dataset.copy]=el.value;paper();saveDraft();return
 }
 if(!el.dataset.field&&el.dataset.override===undefined)return;
 const k=el.dataset.field;
 if(el.type==='text'){
  d[k]=el.value;
  if(k==='title')$('name').textContent=d.title||'new quote';
  if($('modal').open&&$('paperBox'))paper();
  else if(k==='feeNote')d.details='';
  saveDraft();return
 }
 let v=el.value;
 if(el.type==='number'||el.type==='range'){
  const optional=k==='budget'||el.dataset.override!==undefined;
  if(v===''&&!optional&&!done)return;
  if(v===''&&optional)v='';
  else{
   v=Math.max(+el.min,Math.min(+el.max,Number(v)||0));
   v=cents(Math.round(v/Number(el.step||1))*Number(el.step||1));
   if(done&&el.type==='number')el.value=v;
  }
 }else if(el.type==='checkbox')v=el.checked;
 else if(el.dataset.numeric==='true')v=Number(v);
 if(el.dataset.override!==undefined){
  const i=+el.dataset.override;
  v=v===''?null:v;
  if(d.overrides[i]===v)return;
  d.overrides[i]=v;
 }else{
  if(d[k]===v)return;
  d[k]=v;
 }
 sync(k!=='budget')
}
document.addEventListener('input',e=>{if(e.target.tagName!=='SELECT')changeInput(e.target)});
document.addEventListener('change',e=>{
 const el=e.target;
 if(el.id==='preset'){loadPreset(el.value);notify('Preset applied');return}
 if(el.dataset.setting)el.dataset.changed='yes';
 if(el.tagName==='SELECT'||el.type==='number')changeInput(el,true);
});
document.addEventListener('focusout',e=>{if(e.target.type==='number')changeInput(e.target,true)});
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&['saveName','saveClient'].includes(e.target.id)){e.preventDefault();nameNow(!!document.querySelector('[data-action=saveNow]'),false)}else if(e.key==='Enter'&&e.target.type==='number')e.target.blur()});
const handlers={
 builder:()=>showPage('builder'),saved:()=>showPage('saved'),new:()=>{loadPreset('event',false);showPage('builder')},
 close:closeModal,save:()=>nameDialog('save'),rename:()=>nameDialog('rename'),nameNow:()=>nameNow(false),saveNow:()=>nameNow(true),saveNew:()=>nameNow(true,true),
 reset:()=>dialog('Reset this quote?',`<p>Restore the ${scopes[d.key].label.toLowerCase()} preset and clear the current draft. Saved quotes will stay unchanged.</p>`,btn('close','Cancel')+btn('clear','Reset quote','reset','primary')),
 clear:()=>{closeModal();loadPreset(d.key,false);notify('Quote reset')},
 checklist,math,settings:configure,
 preview:()=>{if(!d.videos&&!d.photos&&!d.rawOn&&!d.crew&&!d.versions){notify('Choose a deliverable before previewing.');return}preview()},
 copyAmount:()=>copyText(currency(estimate(d).total),'Amount copied'),
 copyQuote:()=>{const txt=[...$('paperBox').querySelector('.paper').children].map(x=>x.className==='paperTop'?x.children[0].textContent+' · '+x.children[1].textContent:x.textContent).join('\n\n');closeModal();copyText(txt,'Client quote copied')},
 copyChecklist:()=>{const txt=[...document.querySelectorAll('.question')].map(x=>'• '+x.textContent).join('\n');closeModal();copyText(txt,'Questions copied')},
 print:()=>{paper();printingQuote=true;closeModal();setTimeout(()=>{try{window.print()}finally{printingQuote=false}},70)},
 editTerms:()=>{closeModal();const block=$('block-terms');block.open=true;block.scrollIntoView({block:'center'})},
 useAuto:()=>{d.overrides=[null,null,null];document.querySelectorAll('[data-override]').forEach(e=>e.value='');sync()},
 applyRates:()=>{
  const fields=[...document.querySelectorAll('[data-setting]')];
  if(fields.some(e=>!e.reportValidity()))return;
  for(const e of fields)if(e.dataset.changed||+e.value!==(defaults[e.dataset.setting]??rules[e.dataset.setting]))d[e.dataset.setting]=defaults[e.dataset.setting]=+e.value;
  studio=$('studio').value.trim();d.provider=studio;persist('provider',studio);
  const ok=persist('defaults',defaults);d.terms='';closeModal();render();notify(ok?'Rates updated':'Rates updated for this session')
 },
 defaultRates:()=>{
  defaults={};persist('defaults',defaults);
  const base=initial(d.key);for(const k of Object.keys(rules))d[k]=base[k];d.terms='';closeModal();render();notify('Default rates restored')
 },
 remove:()=>{
  const next=records.filter(x=>x.id!==editSaveId);
  if(!persist('saved',next)){window.alert('Could not change saved quotes in this browser.');return}
  records=next;
  if(savedId===editSaveId){savedId=null;saveDraft()}
  closeModal();listSaved();total();notify('Saved quote removed')
 }
};
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;
 const {action,category:cat,dir,key,turn,del,load,dup}=b.dataset;
 if(action){handlers[action]();return}
 if(cat!==undefined&&+cat!==category(d.key)){loadPreset(productTypes[cat][2][0]);return}
 if(dir){let el=$(key);d[key]=cents(Math.max(+el.min,Math.min(+el.max,d[key]+Number(dir)*Number(el.step))));el.value=d[key];sync();return}
 if(turn){if(d.turn!==turn){d.turn=turn;sync()}return}
 if(b.dataset.fit!==undefined){
  const choice=budgetOptions(d)[+b.dataset.fit];
  if(choice){
   d[choice.k]=choice.v;
   if($(choice.k))$(choice.k).value=choice.v;
   sync();notify('Scope updated to '+currency(choice.total))
  }
  return
 }
 if(load!==undefined||dup!==undefined){
  const q=records[+(load??dup)];d=JSON.parse(JSON.stringify(q.d));savedId=dup!==undefined?null:q.id;
  if(dup!==undefined)d.title+=' · copy';
  render();showPage('builder');return
 }
 if(del!==undefined){editSaveId=records[del].id;dialog('Remove saved quote?',`<p>Remove “${esc(records[del].d.title)}” from this browser? The current draft will stay open.</p>`,btn('close','Cancel')+btn('remove','Remove','trash','danger'))}
});
window.addEventListener('pagehide',saveDraft);
window.addEventListener('beforeprint',()=>{if(!printingQuote&&(!$('paperBox')||!$('modal').open))$('printArea').innerHTML='<p>Use Preview quote to prepare a client estimate for printing.</p>'});
window.matchMedia('(max-width:730px)').addEventListener('change',()=>document.querySelectorAll('[data-category]').forEach((b,i)=>b.lastElementChild.textContent=window.innerWidth<=730?['Events','Social','Brand','Editing','Monthly'][i]:productTypes[i][0]));
mosaic();render();

