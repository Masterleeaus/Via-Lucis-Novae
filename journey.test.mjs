import test from 'node:test';
import assert from 'node:assert/strict';
import {scenes,nextScene,lightDelay} from './journey.mjs';
test('each branch points to a defined scene',()=>{for(const [id,scene] of Object.entries(scenes))for(const [target] of scene.choices)assert.equal(nextScene(id,target),target)});
test('every scene is reachable from the shared table',()=>{const seen=new Set(),visit=id=>{if(seen.has(id))return;seen.add(id);scenes[id].choices.forEach(([target])=>visit(target))};visit('table');assert.equal(seen.size,Object.keys(scenes).length)});
test('every scene has a path home',()=>{for(const start of Object.keys(scenes)){const seen=new Set(),visit=id=>{if(id==='home')return true;if(seen.has(id))return false;seen.add(id);return scenes[id].choices.some(([target])=>visit(target))};assert.ok(visit(start),start)}});
test('invalid choices are rejected',()=>{assert.throws(()=>nextScene('table','resident'));assert.throws(()=>nextScene('unknown','home'));assert.throws(()=>nextScene('toString','home'))});
test('light-year calculation uses Julian years',()=>{assert.deepEqual(lightDelay(4.25),{years:4.25,days:1552.3125});assert.deepEqual(lightDelay(0),{years:0,days:0});for(const n of [-1,Infinity,NaN,'4',1000001])assert.throws(()=>lightDelay(n))});
