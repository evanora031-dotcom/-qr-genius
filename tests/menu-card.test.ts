import test from 'node:test';
import assert from 'node:assert/strict';
import QRCode from 'qrcode';
import {PDFDocument} from 'pdf-lib';
import {menuURL,foreground,menuPDF} from '../src/utils/menuCard';

test('menu links preserve paths and query parameters and reject unusable inputs',()=>{
  assert.equal(menuURL('example.org/food?a=1&b=2#tea'),'https://example.org/food?a=1&b=2#tea');
  for(const s of ['','not a link','javascript:alert(1)','https://u:p@example.org','//example.org','https://example.org/'+'a'.repeat(1200)]) assert.equal(menuURL(s),'');
});
test('menu text adapts to very light and dark brand colors',()=>{
  assert.equal(foreground('#fff3dc'),'#000000');
  assert.equal(foreground('#143f35'),'#ffffff');
});
test('menu PDF uses a 91 × 130 mm card or an A4 sheet',async()=>{
  const image=await QRCode.toDataURL('https://example.org/menu');
  for(const sheet of [false,true]) {
    const file=await menuPDF(image,sheet);
    const doc=await PDFDocument.load(await file.arrayBuffer());
    assert.equal(doc.getPageCount(),1);
    const page=doc.getPage(0);
    assert.deepEqual([page.getWidth(),page.getHeight()].map(n=>Math.round(n*25.4/72)),sheet?[210,297]:[91,130]);
  }
});
