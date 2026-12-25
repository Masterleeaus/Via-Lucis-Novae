import test from 'node:test';
import assert from 'node:assert/strict';
import {stars,worlds,travelTime,perspectives,choosePerspective} from './universe.mjs';
test('each fictional world has a sourced stellar destination',()=>{assert.equal(new Set(stars.map(s=>s.id)).size,stars.length);for(const s of stars){assert.ok(s.distance>0);assert.equal(new URL(s.source).hostname,'science.nasa.gov');assert.equal(worlds.filter(w=>w.star===s.id).length,1)}});
test('constant-speed coordinate time and signal time are separate',()=>{assert.deepEqual(travelTime(4.24,.5),{signalYears:4.24,coordinateYears:8.48});for(const n of [0,1,2,-.5,NaN])assert.throws(()=>travelTime(4.24,n))});
test('interest matching is transparent and cannot override consent',()=>{const options=perspectives('luma',['ecology']);assert.deepEqual(options[0].matches,['ecology']);assert.equal(options[1].invites,false);assert.throws(()=>choosePerspective('luma','ori'));assert.equal(choosePerspective('luma','mira'),'mira')});
test('observer and original character remain available for each world',()=>{for(const w of worlds){assert.equal(choosePerspective(w.id,'observer'),'observer');assert.equal(choosePerspective(w.id,'original'),'original')}assert.throws(()=>perspectives('unknown'));assert.throws(()=>perspectives('luma',['unknown']))});
