import assert from 'node:assert/strict';
import {mergeLibraries} from './merge-libraries.mjs';
const doc={path:['start'],title:'Fixture',markdown:'Test',source:'https://example.com/docs',license:'MIT'},bundle=d=>({schemaVersion:1,libraries:[{id:'fixture',title:'Fixture',versions:[{id:'1',locales:[{id:'en',documents:[d]}]}]}]});
const empty={schemaVersion:1,libraries:[]};assert.equal(mergeLibraries(empty,bundle(doc)).report.added,1);assert.equal(mergeLibraries(bundle(doc),bundle(doc)).report.unchanged,1);assert.equal(mergeLibraries(bundle(doc),bundle({...doc,title:'Changed'})).report.conflicts.length,1);assert.equal(mergeLibraries(bundle(doc),bundle({...doc,title:'Changed'}),{replace:true}).report.updated,1);console.log('Library merge and conflict tests passed.');
