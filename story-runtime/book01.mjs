// Book I, Chapter 1: optional reader choices, separate from the canonical manuscript.
// No score, spiritual ranking, private journal capture or alteration of historical facts.
export const chapterOne=Object.freeze({
 id:'b01-c01',revision:1,start:'arrival',end:'notebook',
 nodes:{
  arrival:{title:'Christmas Eve turns to dinner',text:'Seoul, 25 December 1926. Jun-ho watches his family make room for neighbours at their Christmas gathering.',choices:[{id:'listen',label:'Listen to grandfather',to:'parable'},{id:'help',label:'Help set another place',to:'preparation'}]},
  preparation:{title:'Another place',text:'There is room for one more bowl. The work of hospitality is not invisible to everyone.',choices:[{id:'return',label:'Join the children',to:'parable'}]},
  parable:{title:'Two tables',text:'Grandfather describes two rooms with the same food and long chopsticks. One learns mutual care; the other does not.',choices:[{id:'why',label:'Ask why no one went first',to:'fear'},{id:'tools',label:'Consider changing the utensils',to:'access'}]},
  fear:{title:'Fear of going first',text:'Perhaps they fear that nobody will feed them in return. How can trust begin without certainty?',choices:[{id:'guest',label:'Hear the knock at the door',to:'visitor'}]},
  access:{title:'Another possibility',text:'Shorter utensils might restore independence. Mutual aid and accessible tools need not be opposites.',choices:[{id:'guest',label:'Hear the knock at the door',to:'visitor'}]},
  visitor:{title:'An unexpected guest',text:'A visitor arrives whom some neighbours distrust. Jun-ho feels a conflict between compassion and the wish to protect his family.',choices:[{id:'ask',label:'Ask Mother why she offers him food',to:'mercy'},{id:'boundary',label:'Consider how care and safety can coexist',to:'safety'}]},
  mercy:{title:'Mercy is not permission',text:'Offering food does not make a harmful action right. Kindness and accountability can coexist.',choices:[{id:'reflect',label:'Reflect on the evening',to:'notebook'}]},
  safety:{title:'Protect without hatred',text:'A community can offer assistance without abandoning boundaries or asking someone to tolerate harm.',choices:[{id:'reflect',label:'Reflect on the evening',to:'notebook'}]},
  notebook:{title:'The notebook',text:'Later, Jun-ho draws a vertical line and a circle. What have we forgotten about ourselves?',choices:[]}
 }
});
export function validateChapter(chapter){
 if(!chapter||typeof chapter.id!=='string'||!Number.isSafeInteger(chapter.revision)||chapter.revision<1||!chapter.nodes||!Object.hasOwn(chapter.nodes,chapter.start)||!Object.hasOwn(chapter.nodes,chapter.end))throw new RangeError('Invalid chapter');
 const nodes=chapter.nodes;
 for(const [id,n] of Object.entries(nodes)){
  if(!n||typeof n.title!=='string'||!n.title.trim()||typeof n.text!=='string'||!n.text.trim()||!Array.isArray(n.choices))throw new RangeError('Invalid scene');
  if((id===chapter.end)!==(n.choices.length===0))throw new RangeError('Invalid ending');
  const ids=new Set();for(const c of n.choices){if(!c||typeof c.id!=='string'||!c.id||ids.has(c.id)||typeof c.label!=='string'||!c.label.trim()||!Object.hasOwn(nodes,c.to))throw new RangeError('Invalid choice');ids.add(c.id);}
 }
 const reached=new Set(),pending=[chapter.start];while(pending.length){const id=pending.pop();if(reached.has(id))continue;reached.add(id);pending.push(...nodes[id].choices.map(c=>c.to));}
 if(reached.size!==Object.keys(nodes).length)throw new RangeError('Unreachable scene');
 const canFinish=new Set([chapter.end]);let changed=true;while(changed){changed=false;for(const [id,n] of Object.entries(nodes)){if(!canFinish.has(id)&&n.choices.some(c=>canFinish.has(c.to))){canFinish.add(id);changed=true;}}}
 if(canFinish.size!==reached.size)throw new RangeError('Scene cannot reach ending');
 return true;
}
export function newReading(chapter=chapterOne){validateChapter(chapter);return {chapterId:chapter.id,revision:chapter.revision,choices:[]};}
export function currentScene(chapter,state){
 if(!state||state.chapterId!==chapter.id||state.revision!==chapter.revision||!Array.isArray(state.choices)||state.choices.length>100)throw new RangeError('Invalid reading state');
 let id=chapter.start;for(const choice of state.choices){const edge=chapter.nodes[id].choices.find(c=>c.id===choice);if(!edge)throw new RangeError('Invalid reading history');id=edge.to;}
 return {id,...chapter.nodes[id],finished:id===chapter.end};
}
export function choose(chapter,state,choiceId){
 const scene=currentScene(chapter,state);if(!scene.choices.some(c=>c.id===choiceId)||state.choices.length>=100)throw new RangeError('Invalid choice');
 return {chapterId:chapter.id,revision:chapter.revision,choices:[...state.choices,choiceId]};
}
export function undo(chapter,state){currentScene(chapter,state);return {...state,choices:state.choices.slice(0,-1)};}
export function readingSummary(chapter,state){const scene=currentScene(chapter,state);return {chapterId:chapter.id,revision:chapter.revision,sceneId:scene.id,finished:scene.finished,choiceCount:state.choices.length};}
