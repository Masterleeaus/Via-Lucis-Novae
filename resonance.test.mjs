import test from 'node:test';
import assert from 'node:assert/strict';
import {relations,relationTypes,validateRelations,filterRelations} from './resonance.mjs';
test('curated relationships validate and five relationship types exist',()=>{assert.equal(validateRelations(relations),true);assert.equal(Object.keys(relationTypes).length,5)});
test('node and relationship filters compose without inferring new edges',()=>{assert.deepEqual(filterRelations(relations,{node:'relational-ethics',type:'tension'}).map(r=>r.id),['roles-city']);assert.deepEqual(filterRelations(relations,{node:'vacuum-light'}),[]);assert.deepEqual(filterRelations(relations,{type:'influence'}),[])});
test('reject missing nodes, self edges and unknown types',()=>{for(const bad of [{...relations[0],to:'unknown'},{...relations[0],to:relations[0].from},{...relations[0],type:'proof'}])assert.throws(()=>validateRelations([bad]))});
test('reject duplicate ids and reversed duplicate comparisons',()=>{const r=relations[0];assert.throws(()=>validateRelations([r,r]));assert.throws(()=>validateRelations([r,{...r,id:'reverse',from:r.to,to:r.from}]))});
test('reject missing sources or insufficient historical evidence',()=>{const r=relations[0];for(const bad of [{...r,refs:[]},{...r,refs:[{id:'sep-chinese',version:99}]},{...r,type:'influence'},{...r,type:'contradiction'},{...r,difference:''}])assert.throws(()=>validateRelations([bad]))});
