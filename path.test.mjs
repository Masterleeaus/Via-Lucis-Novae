import test from 'node:test';
import assert from 'node:assert/strict';
import {parsePath,validatePath} from './path.mjs';
test('legacy export imports and receives version',()=>assert.deepEqual(parsePath('{"values":["Hope"],"reflection":"My question"}'),{schemaVersion:1,values:['Hope'],reflection:'My question'}));
test('round trip preserves explicit empty choices',()=>{const p={schemaVersion:1,values:[],reflection:''};assert.deepEqual(parsePath(JSON.stringify(p)),p)});
test('reject invalid versions, duplicates, unknown values, oversized text and malformed JSON',()=>{for(const p of [{schemaVersion:2,values:[],reflection:''},{values:['Hope','Hope'],reflection:''},{values:['Unknown'],reflection:''},{values:[],reflection:'x'.repeat(10001)}])assert.throws(()=>validatePath(p));assert.throws(()=>parsePath('{'));assert.throws(()=>parsePath(' '.repeat(65537)))});
test('ignore unrelated fields without transferring them',()=>assert.deepEqual(validatePath({values:[],reflection:'',identity:'private'}),{schemaVersion:1,values:[],reflection:''}));
