import {levels,scaleAt,logPosition,contactChoices} from './scale-core.mjs';
export function mountScale(root,choices,result){
 const el=(tag,text)=>{const n=document.createElement(tag);if(text)n.textContent=text;return n;};
 const label=el('label','Select a representative biological scale');label.htmlFor='scale-level';const slider=el('input');slider.id='scale-level';slider.type='range';slider.min='0';slider.max=String(levels.length-1);slider.step='1';slider.value='0';
 const output=el('output');output.htmlFor='scale-level';output.setAttribute('aria-live','polite');
 const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 600 130');svg.setAttribute('aria-hidden','true');
 function shape(tag,attrs){const node=document.createElementNS(ns,tag);for(const [k,v] of Object.entries(attrs))node.setAttribute(k,String(v));return node;}
 svg.append(shape('path',{d:'M30 65H570',stroke:'#9bb7bd','stroke-width':2}));
 for(const l of levels)svg.append(shape('circle',{cx:30+540*logPosition(l.metres),cy:65,r:5,fill:'#a6c7c5'}));
 const marker=shape('circle',{cx:30,cy:65,r:11,fill:'#efc784',stroke:'#17242b','stroke-width':2});svg.append(marker);
 const note=el('p'),source=el('p');const link=el('a','OpenStax Biology 2e: studying cells');link.href='https://openstax.org/books/biology-2e/pages/4-1-studying-cells';source.append(link,document.createTextNode(' · Representative sizes are illustrative, not specimen measurements.'));
 function render(){const s=scaleAt(Number(slider.value));marker.setAttribute('cx',String(30+540*logPosition(s.metres)));output.textContent=s.label+' · '+s.display;slider.setAttribute('aria-valuetext',s.label+' '+s.display);note.textContent=s.note+' Approximately '+Math.round(s.relative).toLocaleString('en-US')+' times smaller in length than the reference human. The ladder is logarithmic.';}
 slider.addEventListener('input',render);root.append(label,slider,output,svg,note,source);render();
 for(const [key,label] of [['permission','Ask permission'],['translation','Check the translation'],['pause','Pause and listen']]){const button=el('button',label);button.type='button';button.onclick=()=>{result.textContent=contactChoices[key]+' These optional reflections do not change the chapter.'};choices.append(button);}
}
