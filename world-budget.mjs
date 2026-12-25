// Fictional budget sandbox. Units are illustrative, not empirical forecasts.
export const projects=Object.freeze([{id:'kitchen',name:'Accessible shared kitchen',cost:35,tradeoff:'Shared access; requires staffing and maintenance.'},{id:'grants',name:'Individual grants',cost:30,tradeoff:'Personal choice; supply shortages may remain.'},{id:'access',name:'Accessible transport',cost:25,tradeoff:'Improves physical access; ongoing operating costs.'},{id:'reserve',name:'Emergency reserve',cost:20,tradeoff:'Protects against disruption; reduces immediate spending.'}].map(Object.freeze));
export function evaluate(ids){if(!Array.isArray(ids)||new Set(ids).size!==ids.length||ids.some(id=>!projects.some(p=>p.id===id)))throw new RangeError('Invalid projects');const selected=projects.filter(p=>ids.includes(p.id));const spent=selected.reduce((n,p)=>n+p.cost,0);if(spent>100)throw new RangeError('Budget exceeded');return {selected,spent,remaining:100-spent};}
export function toggle(ids,id){evaluate(ids);return evaluate(ids.includes(id)?ids.filter(x=>x!==id):[...ids,id]).selected.map(p=>p.id);}
if(typeof document!=='undefined'){
 const root=document.getElementById('world-budget');if(root){
 let ids=[],history=[];const key='via-world-budget-v1';
 const status=document.getElementById('world-budget-status'),list=document.getElementById('world-projects'),meter=document.getElementById('world-budget-meter'),summary=document.getElementById('world-budget-summary');
 function render(){const state=evaluate(ids);meter.value=state.spent;summary.textContent=state.spent+' / 100 illustrative units allocated; '+state.remaining+' remaining.';list.replaceChildren();for(const p of projects){const b=document.createElement('button');b.type='button';b.textContent=(ids.includes(p.id)?'Remove ':'Fund ')+p.name+' ('+p.cost+')';b.setAttribute('aria-pressed',String(ids.includes(p.id)));b.disabled=!ids.includes(p.id)&&p.cost>state.remaining;b.onclick=()=>{const next=toggle(ids,p.id);history.push(ids);ids=next;render()};const row=document.createElement('div');const detail=document.createElement('p');detail.textContent=p.tradeoff;row.append(b,detail);list.append(row)}document.getElementById('world-undo').disabled=!history.length;}
 document.getElementById('world-undo').onclick=()=>{if(history.length){ids=history.pop();render()}};
 document.getElementById('world-reset').onclick=()=>{history.push(ids);ids=[];render()};
 document.getElementById('world-save').onclick=()=>{try{localStorage.setItem(key,JSON.stringify(ids));status.textContent='Saved on this device.'}catch{status.textContent='Storage unavailable.'}};
 document.getElementById('world-load').onclick=()=>{try{const raw=localStorage.getItem(key);if(raw===null){status.textContent='No saved world.';return}const next=JSON.parse(raw);evaluate(next);history.push(ids);ids=next;render();status.textContent='Saved world restored.'}catch{status.textContent='Saved world could not be loaded.'}};
 document.getElementById('world-delete').onclick=()=>{try{localStorage.removeItem(key);status.textContent='Saved world deleted.'}catch{status.textContent='Storage unavailable.'}};
 render();
 }}
