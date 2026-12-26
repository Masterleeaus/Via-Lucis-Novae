import {chapterOne,currentScene,newReading} from '../story-runtime/book01.mjs';
export const storageKey='vln-book01-chapter01-v1';
export function chapterParagraphs(markdown){
 if(typeof markdown!=='string'||markdown.length>1000000)throw new Error('Invalid manuscript');
 const match=markdown.match(/^### Chapter 1 — The Christmas Table\s*$([\s\S]*?)(?=^### Chapter \d+\b|$\s*(?![\s\S]))/m);
 if(!match)throw new Error('Chapter 1 not found');
 return match[1].trim().split(/\r?\n\s*\r?\n/).map(p=>p.trim()).filter(Boolean);
}
export function restoreReading(raw){if(typeof raw!=='string'||raw.length>10000)throw new Error('Invalid saved reading');const state=JSON.parse(raw);currentScene(chapterOne,state);return {chapterId:state.chapterId,revision:state.revision,choices:[...state.choices]};}
export const freshReading=()=>newReading(chapterOne);
export const sceneArt=Object.freeze({arrival:'table',preparation:'table',parable:'parable',fear:'parable',access:'parable',visitor:'door',mercy:'door',safety:'door',notebook:'notebook'});
