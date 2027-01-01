import test from 'node:test';
import assert from 'node:assert/strict';
import {unzipSync} from 'fflate';
import {makeZip,parseBatch,maxBytes} from '../src/utils/bulkQR';

test('CSV handles quoted commas, BOM, Arabic names, repeated labels and reversed columns',()=>{
  const data = parseBatch('\uFEFFname,url\r\n"Desk, A","https://example.org/a,b"\r\nDesk A,example.org/b\r\n../مطعم,example.org',true);
  assert.deepEqual(data.rows.map(x=>x.filename),['001-Desk-A.png','002-Desk-A.png','003-مطعم.png']);
  assert.equal(data.rows[0].url,'https://example.org/a,b');
  assert.equal(parseBatch('url;name\nexample.org;Menu',true).rows[0].filename,'001-Menu.png');
  assert.equal(parseBatch('example.org\nexample.org/b',true).rows.length,2);
  assert.equal(parseBatch('https://example.org/a,b',false).rows[0].url,'https://example.org/a,b');
});

test('invalid rows block export and excessive batches are never silently truncated', async()=>{
  const batch=parseBatch('example.org\n\njavascript:alert(1)\nhttps://user@example.org',false);
  assert.deepEqual(batch.rows.filter(x=>!x.url).map(x=>x.row),[3,4]);
  await assert.rejects(makeZip(batch.rows,()=>{},new AbortController().signal));
  assert.equal(parseBatch('name,url\n"Test,example.org',true).error,'format');
  assert.equal(parseBatch('x'.repeat(maxBytes+1),true).error,'size');
  for(const csv of [true,false]){
    const header=csv?'url\n':'';
    assert.equal(parseBatch(header+'example.org\n'.repeat(100),csv).rows.length,100);
    assert.equal(parseBatch(header+'example.org\n'.repeat(101),csv).error,'limit');
  }
});

test('ZIP has one distinct PNG per entry and can be cancelled',async()=>{
  const {rows}=parseBatch('name,url\nA,example.org/1\nA,example.org/2',true);
  const task=new AbortController();
  const files=unzipSync(await makeZip(rows,()=>{},task.signal));
  assert.deepEqual(Object.keys(files),['001-A.png','002-A.png']);
  for(const data of Object.values(files)) assert.deepEqual([...data.slice(0,4)],[137,80,78,71]);
  assert.notDeepEqual(files['001-A.png'],files['002-A.png']);
  await assert.rejects(makeZip(rows,()=>task.abort(),task.signal),/Cancelled/);
});
