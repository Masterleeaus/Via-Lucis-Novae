import {chapterOne,currentScene,newReading} from '../story-runtime/book01.mjs';
export const storageKey='vln-book01-chapter01-v1';
export const chapters=Object.freeze({1:{title:'The Christmas Table',date:'Seoul, Korea · 25 December 1926',art:'table'},2:{title:'The Forgotten Notebook',date:'Seoul and Daejeon, South Korea · December 2019',art:'inheritance'},3:{title:'The Year of Fear',date:'Daejeon, South Korea · March 2020 onward',art:'queue'},4:{title:'A World Within a World',date:'Daejeon, South Korea · June 2020',art:'network'}});
export function chapterParagraphs(markdown,number=1){
 if(typeof markdown!=='string'||markdown.length>1000000||!Object.hasOwn(chapters,number))throw new Error('Invalid manuscript or chapter');
 const lines=markdown.replace(/\r\n/g,'\n').split('\n');
 const start=lines.findIndex(line=>line.trim()===`### Chapter ${number} — ${chapters[number].title}`);
 if(start<0)throw new Error('Chapter not found');
 const end=lines.findIndex((line,i)=>i>start&&/^### Chapter \d+\b/.test(line));
 return lines.slice(start+1,end<0?undefined:end).join('\n').trim().split(/\n\s*\n/).map(p=>p.trim()).filter(Boolean);
}
export function restoreReading(raw){if(typeof raw!=='string'||raw.length>10000)throw new Error('Invalid saved reading');const state=JSON.parse(raw);currentScene(chapterOne,state);return {chapterId:state.chapterId,revision:state.revision,choices:[...state.choices]};}
export const freshReading=()=>newReading(chapterOne);
export const sceneArt=Object.freeze({arrival:'table',preparation:'table',parable:'parable',fear:'parable',access:'parable',visitor:'door',mercy:'door',safety:'door',notebook:'notebook'});
