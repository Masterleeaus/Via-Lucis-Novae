import {initialWorld,options,applyChoice} from './world-lab.mjs';
const root=document.getElementById('world-play');
if(root){let state=initialWorld(),history=[],note='';
function render(){root.replaceChildren();const p=document.createElement('p');p.setAttribute('role','status');p.textContent='Round '+state.round+' of 3 · '+state.budget+' resource units remaining. '+note;root.append(p);
for(const key of ['access','choice','ecology']){const label=document.createElement('label');label.textContent=key+' · '+state[key]+' illustrative points ';const meter=document.createElement('meter');meter.min=0;meter.max=9;meter.value=state[key];label.append(meter);root.append(label);}
for(const o of options){const b=document.createElement('button');b.type='button';b.textContent=o.title+' ('+o.cost+' units)';b.disabled=state.round>=3||state.budget<o.cost;b.onclick=()=>{history.push({state,note});state=applyChoice(state,o.id);note=o.tradeoff;render()};root.append(b);}
for(const [name,action] of [['Undo',()=>{const prev=history.pop();if(prev){state=prev.state;note=prev.note}}],['Reset',()=>{state=initialWorld();history=[];note=''}]]){const b=document.createElement('button');b.textContent=name;b.disabled=name==='Undo'&&!history.length;b.onclick=()=>{action();render()};root.append(b);}}
render();}
