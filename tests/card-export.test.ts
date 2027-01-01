import test from 'node:test';
import assert from 'node:assert/strict';
import { PDFDocument } from 'pdf-lib';
import { cardPDF, vcfText } from '../src/utils/cardExport';
import QRCode from 'qrcode';

test('VCF folding preserves multibyte text and ends with CRLF', () => {
  const value = 'BEGIN:VCARD\nVERSION:3.0\nFN:' + 'محمد 🌍'.repeat(25) + '\nEND:VCARD';
  const output = vcfText(value);
  assert.ok(output.endsWith('\r\n'));
  for (const line of output.split('\r\n')) assert.ok(new TextEncoder().encode(line).length <= 75);
  assert.equal(output.replace(/\r\n /g,'').replaceAll('\r\n','\n'), value + '\n');
});

test('business card PDF has two 90 by 50 mm pages', async () => {
  const png = await QRCode.toDataURL('example');
  const blob = await cardPDF([png,png]);
  const doc = await PDFDocument.load(await blob.arrayBuffer());
  assert.equal(doc.getPageCount(),2);
  for (const page of doc.getPages()) {
    assert.ok(Math.abs(page.getWidth()*25.4/72 - 90) < 0.01);
    assert.ok(Math.abs(page.getHeight()*25.4/72 - 50) < 0.01);
  }
});
