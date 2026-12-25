import test from 'node:test';
import assert from 'node:assert/strict';
import {scenes,nextScene,lightDelay,validateJourneySnapshot,saveJourneySnapshot,loadJourneySnapshot} from './journey.mjs';
test('each branch points to a defined scene',()=>{for(const [id,scene] of Object.entries(scenes))for(const [target] of scene.choices)assert.equal(nextScene(id,target),target)});
test('every scene is reachable from the shared table',()=>{const seen=new Set(),visit=id=>{if(seen.has(id))return;seen.add(id);scenes[id].choices.forEach(([target])=>visit(target))};visit('table');assert.equal(seen.size,Object.keys(scenes).length)});
test('every scene has a path home',()=>{for(const start of Object.keys(scenes)){const seen=new Set(),visit=id=>{if(id==='home')return true;if(seen.has(id))return false;seen.add(id);return scenes[id].choices.some(([target])=>visit(target))};assert.ok(visit(start),start)}});
test('invalid choices are rejected',()=>{assert.throws(()=>nextScene('table','resident'));assert.throws(()=>nextScene('unknown','home'));assert.throws(()=>nextScene('toString','home'))});
test('light-year calculation uses Julian years',()=>{assert.deepEqual(lightDelay(4.25),{years:4.25,days:1552.3125});assert.deepEqual(lightDelay(0),{years:0,days:0});for(const n of [-1,Infinity,NaN,'4',1000001])assert.throws(()=>lightDelay(n))});

test('journey checkpoints persist only validated scene history',()=>{
 const map=new Map(),storage={getItem:k=>map.get(k)??null,setItem:(k,v)=>map.set(k,v)};
 assert.equal(loadJourneySnapshot(storage),null);
 const draft={schemaVersion:1,current:'home',history:['table','care','city']};
 assert.deepEqual(saveJourneySnapshot(storage,{...draft,reflection:'private'}),draft);
 assert.deepEqual(loadJourneySnapshot(storage),draft);
});
test('malformed, incompatible and impossible snapshots are rejected',()=>{
 const draft={schemaVersion:1,current:'home',history:['table','care','city']};
 for(const bad of [{...draft,schemaVersion:2},{...draft,history:['table','resident']},{...draft,current:'unknown'},{...draft,history:['home']},{...draft,history:Array(201).fill('table')}])assert.throws(()=>validateJourneySnapshot(bad));
});
test('return home remains valid from every scene',()=>{for(const id of Object.keys(scenes).filter(id=>id!=='home'))assert.equal(validateJourneySnapshot({schemaVersion:1,current:'home',history:[id]}).current,'home')});
