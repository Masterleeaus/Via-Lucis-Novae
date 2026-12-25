import test from 'node:test';import assert from 'node:assert/strict';import {destinations,signalTimes} from './highway.mjs';
test('signal round trip doubles one way delay',()=>assert.deepEqual(signalTimes(4.25),{oneWay:4.25,roundTrip:8.5}));
test('reject invalid distances',()=>{for(const v of [-1,NaN,Infinity,'4',1000001])assert.throws(()=>signalTimes(v))});
test('fictional and observed destinations remain distinct',()=>{for(const d of destinations){assert.ok(d.ly>0);assert.equal(d.source===null,d.kind==='fictional world')}});
