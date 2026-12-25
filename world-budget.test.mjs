import test from 'node:test';import assert from 'node:assert/strict';import {evaluate,toggle} from './world-budget.mjs';
test('empty budget',()=>assert.equal(evaluate([]).remaining,100));
test('allocation',()=>assert.equal(evaluate(['kitchen','grants']).remaining,35));
test('reject overspend',()=>assert.throws(()=>evaluate(['kitchen','grants','access','reserve'])));
test('reject duplicates and unknowns',()=>{assert.throws(()=>evaluate(['grants','grants']));assert.throws(()=>evaluate(['unknown']))});
test('toggle reversible',()=>assert.deepEqual(toggle(toggle([],'access'),'access'),[]));
