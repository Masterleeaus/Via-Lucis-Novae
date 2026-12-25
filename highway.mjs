// Distances are rounded educational reference values, not a navigation ephemeris.
export const destinations=Object.freeze([
 Object.freeze({id:'proxima',name:'Proxima Centauri',ly:4.25,source:'https://imagine.gsfc.nasa.gov/features/cosmic/nearest_star_info.html',kind:'observed star'}),
 Object.freeze({id:'sirius',name:'Sirius',ly:8.6,source:'https://earthsky.org/astronomy-essentials/proxima-centauri-our-suns-nearest-neighbor/',kind:'observed star'}),
 Object.freeze({id:'luma',name:'Luma',ly:12,source:null,kind:'fictional world'})
]);
export function signalTimes(ly){if(typeof ly!=='number'||!Number.isFinite(ly)||ly<0||ly>1000000)throw new RangeError('Invalid distance');return {oneWay:ly,roundTrip:2*ly};}
export function mountHighway(doc){
 const list=doc.getElementById('highway-destinations'),input=doc.getElementById('light-distance'),delay=doc.getElementById('highway-delay'),source=doc.getElementById('highway-source');
 if(!list||!input||!delay||!source)return;
 const fmt=new Intl.NumberFormat('en',{maximumFractionDigits:3});
 function render(){try{const t=signalTimes(input.valueAsNumber);delay.textContent=fmt.format(t.oneWay)+' years one way · '+fmt.format(t.roundTrip)+' years for an immediate reply (static approximation).';}catch{delay.textContent='Choose a valid distance.'}}
 for(const d of destinations){const b=doc.createElement('button');b.type='button';b.textContent=d.name+' · '+d.ly+' ly · '+d.kind;b.addEventListener('click',()=>{input.value=String(d.ly);input.dispatchEvent(new Event('input'));source.replaceChildren();if(d.source){const a=doc.createElement('a');a.href=d.source;a.textContent='Distance reference for '+d.name;source.append(a)}else source.textContent='Luma and its distance are invented for this story.';});list.append(b);}
 input.addEventListener('input',()=>{source.replaceChildren();render()});render();
}
if(typeof document!=='undefined')mountHighway(document);
