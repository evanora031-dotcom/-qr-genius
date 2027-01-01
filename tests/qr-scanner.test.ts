import {test} from 'node:test';
import assert from 'node:assert/strict';
import QRCode from 'qrcode';
import {readPixels, webDestination} from '../src/utils/scan';

function frame(value: string, invert = false) {
  const qr = QRCode.create(value).modules;
  const width = (qr.size + 8) * 6;
  const data = new Uint8ClampedArray(width * width * 4).fill(255);
  for (let y=0; y<width; y++) for (let x=0; x<width; x++) {
    const r = Math.floor(y/6)-4, c = Math.floor(x/6)-4;
    const black = r>=0 && c>=0 && r<qr.size && c<qr.size && Boolean(qr.get(r,c));
    const i = (y*width+x)*4;
    if (black !== invert) data.fill(0,i,i+3);
  }
  return {data, width, height:width} as ImageData;
}

test('scanner reads normal, inverted and multilingual codes, and handles empty images', () => {
  for (const value of ['https://example.org/path?a=1&b=2','اتصال بالشبكة','WIFI:T:WPA;S:Example;P:test;;']) {
    assert.equal(readPixels(frame(value)),value);
    assert.equal(readPixels(frame(value,true)),value);
  }
  const blank = frame('blank');
  blank.data.fill(255);
  assert.equal(readPixels(blank),null);
});

test('scanner only offers an explicit web link without embedded credentials', () => {
  assert.equal(webDestination('https://example.org/path?q=test')?.host,'example.org');
  assert.equal(webDestination('http://example.org')?.protocol,'http:');
  for (const value of ['example.org','javascript:alert(1)','data:text/plain,test','https://example.org@outside.example','https://ex\nample.org','//example.org','WIFI:T:WPA;S:Test;;','https://example.org/\u202eabc']) {
    assert.equal(webDestination(value),null);
  }
});
