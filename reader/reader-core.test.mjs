import test from 'node:test';import assert from 'node:assert/strict';import {chapterParagraphs,restoreReading,freshReading,sceneArt} from './reader-core.mjs';import {chapterOne,choose} from '../story-runtime/book01.mjs';
test('extract only chapter one, including final line',()=>assert.deepEqual(chapterParagraphs('# Book\n### Chapter 1 — The Christmas Table\n\nFirst.\n\nLast.\n\n### Chapter 2 — Next\n\nSpoiler.'),['First.','Last.']));
test('single chapter and missing chapter',()=>{assert.deepEqual(chapterParagraphs('### Chapter 1 — The Christmas Table\n\nOnly.'),['Only.']);assert.throws(()=>chapterParagraphs('Other'))});
test('saved progress is replay validated',()=>{const s=choose(chapterOne,freshReading(),'help');assert.deepEqual(restoreReading(JSON.stringify(s)),s);assert.throws(()=>restoreReading(JSON.stringify({...s,choices:['invalid']})));assert.throws(()=>restoreReading('null'));});
test('every scene has known art',()=>assert.deepEqual(Object.keys(sceneArt).sort(),Object.keys(chapterOne.nodes).sort()));

test('chapter two extraction excludes earlier and later scenes',()=>assert.deepEqual(chapterParagraphs('### Chapter 1 — The Christmas Table\n\nEarlier.\n\n### Chapter 2 — The Forgotten Notebook\n\nLater.\n\n### Chapter 3 — The Year of Fear\n\nSpoiler.',2),['Later.']));
test('invalid chapter fails closed',()=>assert.throws(()=>chapterParagraphs('text',9)));

test('chapter three retains internal scene headings without leaking chapter four',()=>assert.deepEqual(chapterParagraphs('### Chapter 3 — The Year of Fear\n\nFirst.\n\n### The anomaly\n\nSecond.\n\n### Chapter 4 — A World Within a World\n\nLater.',3),['First.','### The anomaly','Second.']));

test('chapter four does not expose chapter five',()=>assert.deepEqual(chapterParagraphs('### Chapter 4 — A World Within a World\n\nHere.\n\n### Chapter 5 — The Ones Who Waited\n\nLater.',4),['Here.']));
