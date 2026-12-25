// Original editorial fiction. The graph is not recovered canon or a model of real consciousness.
export const scenes={
 table:{title:'The Two Tables',text:'The food is plentiful, but the long utensils make feeding oneself difficult. Both rooms have the same resources. What changes when people change how they relate to one another?',choices:[['care','Offer help with consent'],['tools','Redesign the tools']]},
 care:{title:'The First Light',text:'You offer a bite to someone who welcomes it. Another person cannot participate in the same way. Mutual care becomes a practice of listening, not a condition of belonging.',choices:[['city','Carry the insight into the city'],['tools','Explore accessible tools too']]},
 tools:{title:'A Different Kind of Freedom',text:'A shorter utensil and a stable bowl make independent eating possible. Some people still prefer shared assistance. The table has room for both.',choices:[['city','Carry both approaches into the city']]},
 city:{title:'Cities of Light',text:'Beyond the table stands an unfinished city. Its inhabitants disagree about how to share resources and opportunity. They invite you to listen before proposing changes.',choices:[['home','Begin with home and living communities'],['highway','Explore the fictional Highway of Light']]},
 home:{title:'Home First',text:'The life you already live matters. Imagine one attainable action that would make your home, relationships or community more welcoming. You can reflect, stop, or continue the fictional journey.',choices:[['city','Return to the city'],['highway','Explore farther']]},
 highway:{title:'The Highway of Light',text:'Imagine stars as distant ports on a fictional highway. Real physics supplies a constraint: light and causal signals travel no faster than the vacuum speed of light locally. A narrative time skip is fiction, not physical travel.',choices:[['arrival','Imagine arriving at a fictional world'],['home','Return home']]},
 arrival:{title:'A World of Many Voices',text:'On the fictional world of Luma, residents are deciding how to restore access to a shared water system. They have expertise, different needs and the right to refuse outside help. Choose how to participate in this story.',choices:[['observer','Observe without intervening'],['resident','Follow a consenting fictional resident'],['home','Return home']]},
 observer:{title:'The Observer',text:'You listen to residents describe the water system in their own terms. You can learn without making decisions for them. Some disagreements remain unresolved.',choices:[['arrival','Choose another perspective'],['home','Bring the insight home']]},
 resident:{title:'A Shared Perspective',text:'A fictional resident named Mira invites you to follow her perspective in the story. She wants accessible water points and transparent local decisions. You can support her proposal, but the residents choose what happens.',choices:[['home','Reflect and return home'],['arrival','Leave this perspective']]}
};
export function nextScene(current,target){
 if(!Object.hasOwn(scenes,current)||!scenes[current].choices.some(([id])=>id===target))throw new RangeError('Invalid story choice');
 return target;
}
export function lightDelay(lightYears){
 if(typeof lightYears!=='number'||!Number.isFinite(lightYears)||lightYears<0||lightYears>1000000)throw new RangeError('Enter a distance from 0 to 1,000,000 light-years');
 return {years:lightYears,days:lightYears*365.25};
}
export function mountJourney(doc){
 const title=doc.getElementById('journey-title'),text=doc.getElementById('journey-text'),options=doc.getElementById('journey-options');
 if(!title||!text||!options)return;
 let current='table',history=[];
 const back=doc.getElementById('journey-back'),home=doc.getElementById('journey-home'),reset=doc.getElementById('journey-reset'),science=doc.getElementById('journey-science');
 function render(focus=false){
  const scene=scenes[current];title.textContent=scene.title;text.textContent=scene.text;options.replaceChildren();
  for(const [id,label] of scene.choices){const b=doc.createElement('button');b.type='button';b.textContent=label;b.addEventListener('click',()=>{history.push(current);current=nextScene(current,id);render(true)});options.append(b);}
  back.disabled=history.length===0;science.hidden=current!=='highway';if(focus)title.focus();
 }
 back.addEventListener('click',()=>{if(history.length){current=history.pop();render(true)}});
 home.addEventListener('click',()=>{if(current!=='home'){history.push(current);current='home';render(true)}});
 reset.addEventListener('click',()=>{history=[];current='table';render(true)});
 const distance=doc.getElementById('light-distance'),result=doc.getElementById('light-result');
 function calculate(){try{const d=distance.valueAsNumber,r=lightDelay(d);result.textContent=new Intl.NumberFormat('en',{maximumFractionDigits:3}).format(r.years)+' Julian years ('+new Intl.NumberFormat('en',{maximumFractionDigits:2}).format(r.days)+' days) for a light signal.';}catch{result.textContent='Enter a valid non-negative distance, up to 1,000,000 light-years.';}}
 distance.addEventListener('input',calculate);calculate();render();
}
if(typeof document!=='undefined')mountJourney(document);
