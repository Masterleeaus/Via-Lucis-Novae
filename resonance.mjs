import {claims,sources,labels,validateRegistry} from './evidence.mjs';
// Editorial comparison, never a consensus score or transitive proof.
export const relationTypes=Object.freeze({
 resonance:'Thematic resonance',tension:'Tension / difference',contradiction:'Contradiction',
 influence:'Documented historical influence',similarity:'Similarity — origin unresolved'
});
export const relations=[
 {id:'care-relations',from:'relational-ethics',to:'buddhist-compassion',type:'resonance',theme:'Care and relationships',note:'Both entries direct attention beyond isolated individual choices.',difference:'Confucian character cultivation and Buddhist approaches to suffering have distinct aims and philosophical foundations.',refs:[{id:'sep-chinese',version:1},{id:'sep-buddhist',version:1}]},
 {id:'relationships-commons',from:'relational-ethics',to:'commons',type:'resonance',theme:'Cooperation',note:'Both consider relationships and collective arrangements, through different disciplines.',difference:'Ethical cultivation is not equivalent to empirical research on institutional governance.',refs:[{id:'sep-chinese',version:1},{id:'ostrom',version:1}]},
 {id:'commons-city',from:'commons',to:'city-design',type:'resonance',theme:'Shared resources',note:'The fictional design takes inspiration from commons research.',difference:'The imagined city is not a tested intervention and the research cannot validate its invented outcomes.',refs:[{id:'ostrom',version:1}]},
 {id:'table-care',from:'table-allegory',to:'buddhist-compassion',type:'similarity',theme:'Mutual care',note:'The allegory and Buddhist ethical entry can be compared through the theme of care.',difference:'The allegory has uncertain provenance. The comparison establishes neither Buddhist authorship nor independent origin.',refs:[{id:'sep-buddhist',version:1}]},
 {id:'table-commons',from:'table-allegory',to:'commons',type:'resonance',theme:'Cooperation',note:'Both invite questions about how shared resources are used.',difference:'An illustrative story cannot substitute for research on institutional outcomes.',refs:[{id:'ostrom',version:1}]},
 {id:'care-hope',from:'buddhist-compassion',to:'shared-hope',type:'resonance',theme:'Flourishing',note:'Reducing suffering and the aspiration for dignity can inform a constructive conversation.',difference:'A contemporary project aspiration is not a statement of Buddhist doctrine.',refs:[{id:'sep-buddhist',version:1}]},
 {id:'roles-city',from:'relational-ethics',to:'city-design',type:'tension',theme:'Individual choice and relationships',note:'The fictional design raises questions about individually chosen support and the role of inherited relationships.',difference:'This is an editorial comparison, not a claim that Confucian ethics uniformly opposes autonomy.',refs:[{id:'sep-chinese',version:1}]}
];
export function validateRelations(list,claimList=claims,sourceList=sources){
 validateRegistry(sourceList,claimList);
 if(!Array.isArray(list))throw new RangeError('Invalid relations');
 const ids=new Set(),pairs=new Set(),nodes=new Set(claimList.map(c=>c.id)),refs=new Set(sourceList.map(s=>s.id+':'+s.version));
 for(const r of list){
  if(!r||typeof r.id!=='string'||!r.id||ids.has(r.id)||!nodes.has(r.from)||!nodes.has(r.to)||r.from===r.to||!Object.hasOwn(relationTypes,r.type))throw new RangeError('Invalid relation');
  ids.add(r.id);const pair=(r.type==='influence'?[r.from,r.to]:[r.from,r.to].sort()).join('|')+'|'+r.type;if(pairs.has(pair))throw new RangeError('Duplicate relation');pairs.add(pair);
  for(const k of ['theme','note','difference'])if(typeof r[k]!=='string'||!r[k].trim())throw new RangeError('Missing comparison context');
  if(!Array.isArray(r.refs)||!r.refs.length||r.refs.some(x=>!x||!refs.has(x.id+':'+x.version)))throw new RangeError('Missing source provenance');
  if(['influence','contradiction'].includes(r.type)&&(typeof r.directEvidence!=='string'||!r.directEvidence.trim()))throw new RangeError('Direct evidence required for stronger relation');
 }return true;
}
export function filterRelations(list,{node='',type=''}={}){
 return list.filter(r=>(!node||r.from===node||r.to===node)&&(!type||r.type===type));
}
const names={'vacuum-light':'Light speed','relational-ethics':'Relational ethics','buddhist-compassion':'Buddhist compassion','commons':'Commons research','city-design':'Fictional city','table-allegory':'Two tables','shared-hope':'Shared hope'};
export function mountResonance(doc){
 const root=doc.getElementById('resonance-map');if(!root)return;
 const kind=doc.getElementById('resonance-kind'),nodes=doc.getElementById('resonance-nodes'),cards=doc.getElementById('resonance-cards'),status=doc.getElementById('resonance-status'),reset=doc.getElementById('resonance-reset');
 let selected='';const svgNS='http://www.w3.org/2000/svg';
 const el=(tag,text)=>{const n=doc.createElement(tag);if(text!==undefined)n.textContent=text;return n;};
 const svg=(tag,attrs)=>{const n=doc.createElementNS(svgNS,tag);for(const [k,v] of Object.entries(attrs))n.setAttribute(k,String(v));return n;};
 const positions=new Map(claims.map((c,i)=>[c.id,{x:300+205*Math.cos(-Math.PI/2+i*2*Math.PI/claims.length),y:220+155*Math.sin(-Math.PI/2+i*2*Math.PI/claims.length)}]));
 function render(){
  const rows=filterRelations(relations,{node:selected,type:kind.value}),active=new Set(rows.flatMap(r=>[r.from,r.to]));
  root.replaceChildren();cards.replaceChildren();const graphic=svg('svg',{viewBox:'0 0 600 440',role:'img','aria-label':'Illustrative network of selected comparisons. Equivalent accessible controls and details follow.'});
  for(const r of rows){const a=positions.get(r.from),b=positions.get(r.to);graphic.append(svg('line',{x1:a.x,y1:a.y,x2:b.x,y2:b.y,stroke:r.type==='tension'?'#e9b46a':'#91cfc2','stroke-width':3,'stroke-dasharray':r.type==='similarity'?'6 5':r.type==='tension'?'2 5':'none'}));}
  for(const c of claims){const p=positions.get(c.id),em=selected===c.id;graphic.append(svg('circle',{cx:p.x,cy:p.y,r:em?13:10,fill:em?'#f5d18c':active.has(c.id)?'#9bd8c9':'#86969e',stroke:'#12252c','stroke-width':2}));const t=svg('text',{x:p.x,y:p.y-19,'text-anchor':'middle',fill:'#f4f0e5','font-size':13});t.textContent=names[c.id]||c.id;graphic.append(t);}
  root.append(graphic);
  for(const b of nodes.querySelectorAll('button'))b.setAttribute('aria-pressed',String(b.dataset.node===selected));
  status.textContent=(selected?(names[selected]||selected)+' · ':'')+rows.length+' comparison'+(rows.length===1?'':'s')+'. No relationship implies proof.';
  if(!rows.length)cards.append(el('p','No curated comparison matches this selection. This is a coverage gap, not evidence of absence.'));
  for(const r of rows){const a=el('article');a.className='evidence-card';a.append(el('small',relationTypes[r.type]+' · '+r.theme),el('h4',(names[r.from]||r.from)+' ↔ '+(names[r.to]||r.to)),el('p',r.note),el('p','Difference / limit: '+r.difference));const ul=el('ul');for(const ref of r.refs){const s=sources.find(s=>s.id===ref.id&&s.version===ref.version);const li=el('li'),link=el('a',s.title);link.href=s.url;li.append(link,el('small',' · source record v'+s.version));ul.append(li);}a.append(ul,el('small','Editorial comparison; specialist review pending.'));cards.append(a);}
 }
 try{validateRelations(relations);for(const [id,label] of Object.entries(relationTypes)){const option=el('option',label);option.value=id;kind.append(option);}for(const c of claims){const b=el('button',names[c.id]||c.id);b.type='button';b.dataset.node=c.id;b.setAttribute('aria-pressed','false');b.addEventListener('click',()=>{selected=selected===c.id?'':c.id;render()});nodes.append(b);}kind.addEventListener('change',render);reset.addEventListener('click',()=>{selected='';kind.value='';render()});render();}catch{status.textContent='Comparison registry unavailable; no relationship inferred.';}
}
if(typeof document!=='undefined')mountResonance(document);
