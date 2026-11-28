import assert from 'node:assert/strict';
import {lineDiff,searchChunks,normalizePreferences} from './platform-next-logic.mjs';
import {renderComponent} from './doc-render-components.mjs';
assert.deepEqual(lineDiff('a\nb\nc','a\nx\nc'),[[' ','a'],['-','b'],['+','x'],[' ','c']]);assert.equal(normalizePreferences({sidebarWidth:999}).sidebarWidth,340);
const chunks=[{id:'1',path:'a/',title:'Arrays',text:'array values',category:'JS'},{id:'2',path:'b/',title:'Python',text:'array values',category:'Python'}];assert.equal(searchChunks(chunks,'array',{category:'JS'})[0].chunk.id,'1');assert.equal(searchChunks(chunks,'nonexistent').length,0);
assert.ok(renderComponent(JSON.stringify({type:'callout',text:'<script>alert(1)</script>'})).includes('&lt;script&gt;'));assert.throws(()=>renderComponent('{"type":"script"}'));assert.throws(()=>renderComponent('{"type":"diagram","nodes":[{"id":"a","label":"A"}],"edges":[["a","b"]]}'));
console.log('Bounded line diff, passage search, display preferences and safe component tests passed.');
