import test from 'node:test';
import assert from 'node:assert/strict';
import {sources,claims,labels,validateRegistry,filterClaims} from './evidence.mjs';
import {scenes} from './journey.mjs';
test('seed registry validates and all narrative links resolve',()=>{assert.equal(validateRegistry(sources,claims),true);for(const c of claims)for(const id of c.scenes)assert.ok(Object.hasOwn(scenes,id));assert.equal(Object.keys(labels).length,7)});
test('status, type, scene and search filters combine',()=>{assert.deepEqual(filterClaims(claims,{status:'established',scene:'highway'}).map(c=>c.id),['vacuum-light']);assert.equal(filterClaims(claims,{type:'fiction',query:'city'}).length,1);assert.equal(filterClaims(claims,{query:'no matching entry'}).length,0)});
test('missing source versions and duplicate records are rejected',()=>{assert.throws(()=>validateRegistry(sources,[{...claims[0],refs:[{id:'bipm-metre',version:99}]}]));assert.throws(()=>validateRegistry([...sources,sources[0]],claims));assert.throws(()=>validateRegistry(sources,[claims[0],claims[0]]))});
test('hope and fiction cannot be promoted to established evidence',()=>{for(const type of ['normative','fiction','interpretation'])assert.throws(()=>validateRegistry(sources,[{...claims[0],type}]));assert.throws(()=>validateRegistry(sources,[{...claims[0],refs:[]}]))});
test('unsafe sources and invalid correction history fail',()=>{assert.throws(()=>validateRegistry([{...sources[0],url:'javascript:alert(1)'}],[]));assert.throws(()=>validateRegistry(sources,[{...claims[0],corrections:[{revision:1,note:'same revision'}]}]));assert.equal(validateRegistry(sources,[{...claims[0],revision:2,corrections:[{revision:1,note:'Clarified scope'}]}]),true)});
