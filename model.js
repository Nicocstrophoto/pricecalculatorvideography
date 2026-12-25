'use strict';
const productTypes=[
 ['Event coverage','calendar',['event','interviews','dinner','celebration']],
 ['Social content','video',['creator','launch']],
 ['Commercial','building',['showroom','classroom','youtube']],
 ['Editing only','cut',['short','ads']],
 ['Monthly plan','repeat',['monthly','standby']]
];
const rules={"rate":100,"step":25,"deposit":50,"extraHour":125,"extraCut":125,"review":60,"next":250,"rush":125,"raw":200,"ads":250,"photoCrew":350,"assistant":275,"editor":80};
const scopes={"event":{"label":"Event highlights","scope":[1,3,1,0,1,0],"time":[30,30,30,90,0,15,30,15],"floor":650,"due":5,"note":"One camera, one venue and a short highlight edit. Allow extra time for travel, multiple rooms or a long program."},"interviews":{"label":"Conference & interviews","scope":[1,5,2,0,1,0],"time":[60,30,45,240,0,30,45,30],"floor":1000,"due":7,"note":"Assumes a highlight edit and an interview video. Confirm the number of speakers, audio feeds and caption requirements.","kind":"Interview & recap"},"dinner":{"label":"Photo & video handoff","scope":[1,2,0,0,0,0],"time":[30,30,30,0,0,0,0,30],"floor":350,"due":3,"note":"Includes a photographer and a raw video transfer. Confirm the photographer’s deliverables and enter any drive costs.","crew":true,"rawIncluded":true},"celebration":{"label":"Celebration films","scope":[1,8,3,0,1,0],"time":[60,60,30,480,0,45,60,30],"floor":1500,"due":12,"note":"Includes a mix of edits. Set film lengths and delivery formats in the client preview.","kind":"Mixed films"},"creator":{"label":"Creator video","scope":[1,2,1,0,1,0],"time":[45,30,15,90,0,15,30,15],"floor":450,"due":4,"note":"Assumes a supplied concept and one vertical video. Add scripting time, alternate hooks and paid usage when required."},"launch":{"label":"Product launch","scope":[1,4,3,10,2,0],"time":[60,30,30,270,40,30,60,30],"floor":950,"due":8,"note":"A small batch of launch clips and edited product photos. Confirm lighting changes, styling and extra formats."},"showroom":{"label":"Brand film","scope":[1,6,1,12,2,3],"time":[120,45,45,480,60,90,90,45],"floor":1700,"due":14,"note":"One brand story with shorter versions. Confirm cutdown lengths, locations and usage before sending the price.","kind":"Brand film"},"classroom":{"label":"Training series","scope":[2,4,3,0,1,3],"time":[180,30,60,720,0,90,90,60],"floor":2300,"due":18,"note":"Three lessons with chapter exports. The example includes an assistant and equipment. Adjust both to match your vendors.","kind":"Class videos","assistant":true,"equipment":250},"youtube":{"label":"YouTube episode","scope":[1,3,1,0,1,0],"time":[60,30,30,300,0,30,45,15],"floor":800,"due":8,"note":"One horizontal episode. Add research, extra cameras and supporting footage if needed.","kind":"YouTube video"},"short":{"label":"Social edit","scope":[0,0,1,0,1,0],"time":[10,0,0,60,0,10,15,10],"floor":100,"due":3,"note":"Assumes neatly organized footage. Include review time if you need to find selects or sync several sound tracks.","edit":true},"ads":{"label":"Ad variations","scope":[0,0,2,0,1,8],"time":[30,0,0,180,0,80,40,30],"floor":500,"due":5,"note":"Two templates with eight alternate exports. Price new storylines as original edits. Confirm ad rights with the client.","edit":true,"kind":"Ad templates"},"monthly":{"label":"Monthly content","scope":[1,4,4,10,1,0],"time":[60,30,30,240,40,20,40,30],"floor":1000,"due":6,"note":"One shoot per month with a batch of clips and photos. Set the contract length under Production & editing.","monthly":true},"standby":{"label":"Recurring shoots","scope":[2,3,8,24,1,0],"time":[120,30,30,480,120,40,80,60],"floor":2000,"due":10,"note":"A recurring plan with more filming and review time. Specify unused visit and cancellation terms in the preview.","monthly":true}};
const phases=['Planning & admin','Filming & travel','Editing & delivery'];
const iconsPhase=['book','video','cut'];
const names=['days','hours','videos','photos','rounds','versions'];
const cents=n=>Math.round((n+1e-8)*100)/100;
function baseDuration(key){
 return {interviews:0,celebration:0,ads:15,showroom:90,youtube:20,classroom:30}[key]??60;
}
function durationUnit(key){
 return ['youtube','classroom'].includes(key)?'minutes':'seconds';
}
function initial(key='event',defaults={}){
 const p=scopes[key],r={...rules,...defaults};
 return {...r, key, ...Object.fromEntries(names.map((n,i)=>[n,p.scope[i]])), minimum:p.floor, step:defaults.step??p.step??r.step, deposit:r.deposit,rush:defaults.rush??p.rush??r.rush,raw:defaults.raw??p.rawFee??r.raw,
 travel:p.time[1],setup:p.time[2],crew:!!p.crew,assist:!!p.assistant,rental:p.equipment||0,rawOn:!!p.rawIncluded,paid:!!p.paidIncluded,
 provider:'',client:'',title:'',location:'',date:'',budget:'',turn:'standard',due:p.due,extra:0,expenses:0,editors:0,editing:1,
 runtime:p.kind||'Short form',length:baseDuration(key),creative:0,interview:0,footage:0,language:0,orientation:key==='showroom'||key==='classroom'||key==='youtube'?'Horizontal':'Vertical',
 extraHours:0, customCost:0,costNote:'', otherFee:0,feeNote:'',months:1,terms:'',details:'',overrides:[null,null,null]};
}
function estimate(d){
 const p=scopes[d.key],t=p.time,[days,hours,videos,photos,rounds,versions]=p.scope;
 const vidRatio=d.videos/Math.max(1,videos);
 const scopeRatio=Math.max(1,vidRatio);
 const pre=t[0]+t[7]+Math.max(0,d.days-days)*20+60*(d.creative+d.extraHours);
 const shoot=d.days*(d.hours*60+d.travel+d.setup);
 const base=baseDuration(d.key);
 const lengthFactor=base?Math.max(1,(d.length||base)/base):1;
 const edit=Math.round((t[3]||75)*vidRatio*d.editing*lengthFactor);
 const photosTime=d.photos*(photos?t[4]/photos:4);
 const variantTime=(versions?t[5]/versions*d.versions:t[5]*vidRatio+10*d.versions);
 const reviewTime=(d.videos||d.photos||d.versions)?d.rounds*(rounds?t[6]/rounds:30)*scopeRatio:0;
 const post=edit+photosTime+variantTime+reviewTime+d.footage*60+d.interview*30+d.language*(d.videos+d.versions)*10;
 const minutes=[pre,shoot,post].map(x=>Math.round(x));
 const actual=minutes.map((n,i)=>d.overrides[i]===null?n:Math.round(d.overrides[i]*60));
 const totalM=actual.reduce((a,b)=>a+b,0);
 const values=actual.map(n=>cents(n*d.rate/60));
 const target=cents(values.reduce((s,v)=>s+v,0));
 const hrsOver=days?Math.max(0,d.hours*d.days-hours*days):0;
 const extraTime=cents(hrsOver*d.extraHour);
 const extraEdits=cents(Math.max(0,d.videos-videos)*d.extraCut);
 const extraReviews=cents(Math.max(0,d.rounds-rounds)*d.review);
 const variableWork=cents((Math.max(0,d.photos-photos)*(photos?t[4]/photos:4)+Math.max(0,d.versions-versions)*(versions?t[5]/versions:10))*d.rate/60);
 const packageFloor=cents(d.minimum+extraTime+extraEdits+extraReviews+variableWork);
 const uplift=cents(Math.max(0,packageFloor-target));
 const labor=cents(target+uplift);
 const costList=[['Photographer',d.crew?d.photoCrew*d.days:0],['Assistant',d.assist?d.assistant*d.days:0],['Outside editing',d.editors*d.editor],['Equipment & studio',d.rental],['Travel expenses',d.expenses],['Other expenses',d.customCost]].map(([n,v])=>[n,cents(v)]);
 const feeList=[['Rush delivery',d.turn==='standard'?0:d[d.turn]],['Raw footage',d.rawOn&&!p.rawIncluded?d.raw:0],['Paid use',d.paid&&!p.paidIncluded?d.ads:0],['Additional fee',d.otherFee]];
 const cost=cents(costList.reduce((s,x)=>s+x[1],0));
 const fees=cents(feeList.reduce((s,x)=>s+x[1],0));
 const exact=cents(labor+cost+fees);
 const total=d.step?cents(Math.ceil((exact-.00001)/d.step)*d.step):exact;
 const rounding=cents(total-exact),deposit=cents(total*d.deposit/100);
 return {minutes,actual,totalM,values,target,packageFloor,extraTime,extraEdits,extraReviews,variableWork,hrsOver,uplift,labor,costList,feeList,cost,fees,exact,total,rounding,deposit,balance:cents(total-deposit),hourly:totalM?(total-cost)*60/totalM:null,contract:cents(total*(p.monthly?d.months:1))};
}
// Find the smallest single scope change that fits. Never change fees, rates, costs or usage.
function budgetOptions(d){
 if(d.budget===''||estimate(d).total<=d.budget)return [];
 const out=[];
 function option(k,v){
  const total=estimate({...d,[k]:v}).total;
  if(total<=d.budget){out.push({k,v,total});return true}
  return false;
 }
 if(d.turn!=='standard'){
  if(d.turn!=='next'||!option('turn','rush'))option('turn','standard');
 }
 for(const [k,min,step] of [['videos',1,1],['rounds',1,1],['versions',0,1],['photos',d.videos||d.rawOn?0:1,1],['hours',1,.5]]){
  let lo=Math.round(min/step),hi=Math.round(d[k]/step)-1,best=null;
  while(lo<=hi){
   const n=Math.floor((lo+hi)/2);
   if(estimate({...d,[k]:n*step}).total<=d.budget){best=n;lo=n+1}
   else hi=n-1;
  }
  if(best!==null)option(k,best*step);
 }
 return out.sort((a,b)=>b.total-a.total).slice(0,2);
}
if(typeof module!=='undefined')module.exports={rules,initial,estimate,scopes,productTypes,budgetOptions,baseDuration};
