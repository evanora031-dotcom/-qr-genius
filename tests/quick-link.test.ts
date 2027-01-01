import test from 'node:test';
import assert from 'node:assert/strict';
import { webLink } from '../src/utils/webLink';
import QRCode from 'qrcode';

test('quick links preserve queries, fragments and HTTPS defaults', async () => {
  const link = webLink(' example.org/menu?a=1&b=2#today ');
  assert.equal(link, 'https://example.org/menu?a=1&b=2#today');
  assert.equal(webLink('http://example.org:8080/a'), 'http://example.org:8080/a');
  assert.match(await QRCode.toDataURL(link, {width: 1024}), /^data:image\/png;base64,/);
});
test('quick links reject malformed inputs and non-web schemes', () => {
  for (const value of ['', 'hello', 'not a link', 'ftp://example.org', 'javascript:alert(1)', 'https://user@example.org']) {
    assert.equal(webLink(value), '');
  }
});
