import {lightDelay} from './journey.mjs';
// Sourced rounded Sun-to-star distances. This is a distance chart, not a sky map.
export const stars=[
 {id:'proxima',name:'Proxima Centauri',distance:4.24,source:'https://science.nasa.gov/sun/facts/'},
 {id:'alpha',name:'Alpha Centauri A/B',distance:4.37,source:'https://science.nasa.gov/sun/facts/'},
 {id:'sirius',name:'Sirius system',distance:8.6,source:'https://science.nasa.gov/image-article/apod-2001-march-18-the-nearest-stars/'},
 {id:'trappist',name:'TRAPPIST-1',distance:40,source:'https://science.nasa.gov/exoplanets/what-is-a-light-year/'}
];
export const worlds=[
 {id:'luma',name:'Luma',star:'proxima',theme:'Shared water access',text:'Residents seek reliable water access while protecting local ecosystems.',characters:[{id:'mira',name:'Mira',role:'Water steward',interests:['ecology','cooperation'],invites:true},{id:'ori',name:'Ori',role:'Resident researcher',interests:['learning','ecology'],invites:false}]},
 {id:'auris',name:'Auris',star:'alpha',theme:'Accessible learning',text:'Communities are redesigning education for different abilities and languages.',characters:[{id:'ren',name:'Ren',role:'Learning designer',interests:['learning','cooperation'],invites:true}]},
 {id:'vesper',name:'Vesper',star:'sirius',theme:'Community autonomy',text:'Residents debate how to share infrastructure while maintaining local decision-making.',characters:[{id:'sela',name:'Sela',role:'Community facilitator',interests:['cooperation','autonomy'],invites:true}]},
 {id:'tessara',name:'Tessara',star:'trappist',theme:'Restoration',text:'A fictional settlement is planning habitat restoration with limited resources.',characters:[{id:'ari',name:'Ari',role:'Restoration planner',interests:['ecology','learning'],invites:true}]}
];
export const interests=['ecology','cooperation','learning','autonomy'];
export function travelTime(distance,fraction){
 const {years}=lightDelay(distance);
 if(typeof fraction!=='number'||!Number.isFinite(fraction)||fraction<=0||fraction>=1)throw new RangeError('Massive travel speed must be greater than zero and below c');
 return {signalYears:years,coordinateYears:years/fraction};
}
export function perspectives(worldId,selected=[]){
 const world=worlds.find(w=>w.id===worldId);if(!world||!Array.isArray(selected)||selected.some(x=>!interests.includes(x)))throw new RangeError('Invalid world or interests');
 return world.characters.map(c=>({...c,matches:c.interests.filter(x=>selected.includes(x))}));
}
export function choosePerspective(worldId,characterId){
 const options=perspectives(worldId);if(characterId==='observer'||characterId==='original')return characterId;
 const c=options.find(x=>x.id===characterId);if(!c||!c.invites)throw new RangeError('Perspective not offered');return c.id;
}
export function mountUniverse(doc){
 const root=doc.getElementById('universe-map');if(!root)return;
 const starSelect=doc.getElementById('universe-star'),speed=doc.getElementById('universe-speed'),result=doc.getElementById('universe-time'),source=doc.getElementById('universe-source'),world=doc.getElementById('universe-world'),chars=doc.getElementById('universe-characters'),status=doc.getElementById('universe-choice');
 const boxes=[...doc.querySelectorAll('#universe-interests input')];
 const el=(tag,text)=>{const n=doc.createElement(tag);if(text!==undefined)n.textContent=text;return n;};
 for(const s of stars){const o=el('option',s.name+' · '+s.distance+' ly');o.value=s.id;starSelect.append(o);}
 function render(){
 const s=stars.find(x=>x.id===starSelect.value)||stars[0],w=worlds.find(x=>x.star===s.id),selected=boxes.filter(x=>x.checked).map(x=>x.value);
 root.replaceChildren();const chart=doc.createElementNS('http://www.w3.org/2000/svg','svg');chart.setAttribute('viewBox','0 0 500 220');chart.setAttribute('role','img');chart.setAttribute('aria-label','Linear distance comparison from the Sun, 0 to 40 light-years. Exact rounded values in destination menu.');
 function mark(tag,attributes,text){const n=doc.createElementNS('http://www.w3.org/2000/svg',tag);for(const [k,v] of Object.entries(attributes))n.setAttribute(k,String(v));if(text!==undefined)n.textContent=text;chart.append(n);}
 for(let i=0;i<=4;i++){const x=145+i*80;mark('line',{x1:x,y1:20,x2:x,y2:190,stroke:'#52636a','stroke-dasharray':'3 4'});mark('text',{x,y:207,'text-anchor':'middle',fill:'#f4f0e5','font-size':11},i*10+' ly');}
 stars.forEach((a,i)=>{const y=35+i*44,x=145+a.distance*8;mark('text',{x:5,y:y+4,fill:'#f4f0e5','font-size':12},a.name);mark('line',{x1:145,y1:y,x2:x,y2:y,stroke:a.id===s.id?'#f5d18c':'#8ac9bf','stroke-width':4});mark('circle',{cx:x,cy:y,r:a.id===s.id?7:4,fill:a.id===s.id?'#f5d18c':'#8ac9bf'});});root.append(chart);
 try{const fraction=Number(speed.value)/100,t=travelTime(s.distance,fraction);result.textContent='Light signal: approximately '+t.signalYears.toFixed(2)+' years. At '+speed.value+'% of c: approximately '+t.coordinateYears.toFixed(2)+' years in the reference frame. Constant speed only; acceleration, braking, motion of stars and energy not modelled.';}catch{result.textContent='Invalid speed selection.';}
 source.href=s.source;source.textContent='Astronomy source for '+s.name;
 world.textContent=w.name+' — fictional world: '+w.theme+'. '+w.text+' This is an invented setting associated with the star only for storytelling; it is not a discovered planet or inhabited world.';
 chars.replaceChildren();for(const c of perspectives(w.id,selected)){const a=el('article');a.className='evidence-card';a.append(el('h4',c.name+' · '+c.role),el('p','Shared story interests: '+(c.matches.join(', ')||'none selected or matched')),el('p',c.invites?'This fictional character offers a perspective.':'This fictional character has not offered a perspective.'));const b=el('button','Follow '+c.name);b.type='button';b.disabled=!c.invites;b.addEventListener('click',()=>{choosePerspective(w.id,c.id);status.textContent='Story perspective: '+c.name+'. You remain free to leave or return home.';});a.append(b);chars.append(a);}
 for(const [id,label] of [['observer','Observe only'],['original','Imagine your own fictional character']]){const b=el('button',label);b.type='button';b.addEventListener('click',()=>{choosePerspective(w.id,id);status.textContent=label+' · '+w.name+' (fiction). No real-world commitment.';});chars.append(b);}
 status.textContent='No perspective selected.';
 }
 starSelect.addEventListener('change',render);speed.addEventListener('change',render);for(const box of boxes)box.addEventListener('change',render);doc.getElementById('universe-home').addEventListener('click',()=>{status.textContent='Returned home. No perspective selected.';doc.getElementById('journey-home')?.click();});render();
}
if(typeof document!=='undefined')mountUniverse(document);
