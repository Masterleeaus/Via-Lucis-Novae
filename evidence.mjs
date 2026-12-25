// Curated public sources; source revision and claim status are independent.
// Design adapted from the Titan Vault Knowledge Authority schemas, not a server-runtime import.
export const labels=Object.freeze({established:'Established',supported:'Supported',possibility:'Reasoned possibility',hypothesis:'Open hypothesis',hope:'Hope',symbolism:'Symbolism / tradition',challenged:'Challenged'});
export const types=['empirical','interpretation','normative','fiction'];
export const sources=[
 {id:'bipm-metre',version:1,title:'Metre — BIPM',url:'https://www.bipm.org/en/si-base-units/metre',scope:'SI definition of the metre and fixed value of c'},
 {id:'sep-chinese',version:1,title:'Chinese Ethics — Stanford Encyclopedia of Philosophy',url:'https://plato.stanford.edu/archives/sum2026/entries/ethics-chinese/',scope:'Scholarly overview of Chinese ethical traditions and autonomy debates'},
 {id:'sep-buddhist',version:1,title:'Ethics in Indian Buddhism — Stanford Encyclopedia of Philosophy',url:'https://plato.stanford.edu/entries/ethics-indian-buddhism/',scope:'Ethical approaches, compassion and suffering in Indian Buddhist traditions'},
 {id:'ostrom',version:1,title:'Elinor Ostrom — Beyond Markets and States',url:'https://dlc.dlib.indiana.edu/dlc/items/484f4147-bdce-4d55-9b8d-fe61f3b2d37b',scope:'Research on governance of common resources and public goods'}
];
const record=(id,statement,type,status,refs,scope,limitations,scenes,topics)=>({id,revision:1,statement,type,status,refs,scope,limitations,scenes,topics,review:'Editorial seed; independent specialist review pending',corrections:[]});
const ref=id=>({id,version:1});
export const claims=[
 record('vacuum-light','The SI fixes the vacuum speed of light at 299,792,458 metres per second.','empirical','established',[ref('bipm-metre')],'SI definition','This does not establish fictional interstellar travel or consciousness transfer.',['highway'],['science']),
 record('relational-ethics','Confucian ethics includes cultivation of character through relationships.','interpretation','symbolism',[ref('sep-chinese')],'Selected Confucian traditions','Accounts differ; inherited roles and individual autonomy can be in tension.',['table','care','city'],['culture','cooperation']),
 record('buddhist-compassion','Many Indian Buddhist ethical frameworks centre compassion and reducing suffering.','interpretation','symbolism',[ref('sep-buddhist')],'Indian Buddhist traditions','This is not an exhaustive account of Buddhism; approaches to discipline and ethical dilemmas differ.',['care','observer','home'],['culture','cooperation']),
 record('commons','Research documents diverse institutional arrangements for governing shared resources.','empirical','supported',[ref('ostrom')],'Commons and public goods research','Outcomes depend on local conditions; no universal success guarantee.',['city','arrival','resident'],['governance','cooperation']),
 record('city-design','A fictional city might combine shared services with individually chosen support.','fiction','possibility',[ref('ostrom')],'Illustrative design inspired by commons research','Not a prediction, intervention trial or estimate of real outcomes.',['city','arrival'],['governance']),
 record('table-allegory','The two tables illustrate how different relationships can change a shared situation.','interpretation','symbolism',[],'Circulating allegory; origin uncertain','Not evidence about an afterlife, nor attributed to a specific culture without a source.',['table','tools'],['culture','cooperation']),
 record('shared-hope','We hope to build communities where dignity and opportunity are widely shared.','normative','hope',[],'Voluntary project aspiration','Hope is not evidence of a future outcome.',['home','city'],['cooperation'])
];
export function validateRegistry(sourceList,claimList){
 if(!Array.isArray(sourceList)||!Array.isArray(claimList))throw new RangeError('Invalid registry');
 const index=new Set(),ids=new Set();
 for(const s of sourceList){if(!s||typeof s.id!=='string'||!s.id||!Number.isSafeInteger(s.version)||s.version<1||typeof s.title!=='string'||!s.title.trim()||typeof s.scope!=='string'||!s.scope.trim())throw new RangeError('Invalid source');const u=new URL(s.url);if(u.protocol!=='https:'||u.username||u.password)throw new RangeError('Invalid source link');const key=s.id+':'+s.version;if(index.has(key))throw new RangeError('Duplicate source version');index.add(key);}
 for(const c of claimList){if(!c||typeof c.id!=='string'||!c.id||ids.has(c.id)||!Number.isSafeInteger(c.revision)||c.revision<1||!types.includes(c.type)||!Object.hasOwn(labels,c.status))throw new RangeError('Invalid claim');ids.add(c.id);
  for(const field of ['statement','scope','limitations','review'])if(typeof c[field]!=='string'||!c[field].trim())throw new RangeError('Missing claim context');
  if(!Array.isArray(c.refs)||c.refs.some(r=>!r||!index.has(r.id+':'+r.version))||!Array.isArray(c.scenes)||!Array.isArray(c.topics)||!Array.isArray(c.corrections))throw new RangeError('Invalid claim links');
  if(['established','supported'].includes(c.status)&&(c.type!=='empirical'||!c.refs.length))throw new RangeError('Evidence label exceeds claim type or source support');
  if(c.corrections.some(r=>!r||typeof r.note!=='string'||!r.note.trim()||!Number.isSafeInteger(r.revision)||r.revision<1||r.revision>=c.revision))throw new RangeError('Invalid correction history');
 }return true;
}
export function filterClaims(list,{status='',type='',scene='',query=''}={}){
 const q=query.trim().toLowerCase();return list.filter(c=>(!status||c.status===status)&&(!type||c.type===type)&&(!scene||c.scenes.includes(scene))&&(!q||[c.statement,c.scope,c.limitations,...c.topics].join(' ').toLowerCase().includes(q)));
}
export function mountEvidence(doc){
 const target=doc.getElementById('evidence-cards');if(!target)return;
 const status=doc.getElementById('evidence-status'),type=doc.getElementById('evidence-type'),query=doc.getElementById('evidence-query'),count=doc.getElementById('evidence-count');
 let scene='';const context=doc.getElementById('evidence-context'),all=doc.getElementById('evidence-all-scenes'),storyLink=doc.getElementById('journey-evidence-link');
 function node(tag,text){const n=doc.createElement(tag);n.textContent=text;return n;}
 function render(){target.replaceChildren();const rows=filterClaims(claims,{status:status.value,type:type.value,query:query.value,scene});count.textContent=rows.length+' of '+claims.length+' entries';if(context)context.textContent=scene?'Showing current story scene only.':'';if(all)all.hidden=!scene;for(const c of rows){const a=doc.createElement('article');a.className='evidence-card';a.append(node('small',labels[c.status]+' · '+c.type),node('h3',c.statement),node('p','Scope: '+c.scope),node('p','Limits and alternative interpretations: '+c.limitations),node('small',c.review+' · Revision '+c.revision));const ul=doc.createElement('ul');for(const r of c.refs){const s=sources.find(s=>s.id===r.id&&s.version===r.version);const li=doc.createElement('li'),link=node('a',s.title);link.href=s.url;link.rel='noopener noreferrer';li.append(link,node('small',' · source record v'+s.version+' · '+s.scope));ul.append(li);}if(c.refs.length)a.append(ul);else a.append(node('p','No external source asserted for this entry.'));a.append(node('p',c.corrections.length?'Corrections: '+c.corrections.map(x=>x.note).join('; '):'No corrections recorded yet.'));target.append(a);}}
 for(const [value,label] of Object.entries(labels)){const o=node('option',label);o.value=value;status.append(o);}
 for(const t of types){const o=node('option',t);o.value=t;type.append(o);}
 try{validateRegistry(sources,claims);for(const el of [status,type,query])el.addEventListener('input',render);storyLink?.addEventListener('click',()=>{scene=storyLink.dataset.scene||'';status.value='';type.value='';query.value='';render();});all?.addEventListener('click',()=>{scene='';render();});render();}catch{count.textContent='Evidence registry unavailable; no claim status inferred.';}
}
if(typeof document!=='undefined')mountEvidence(document);
