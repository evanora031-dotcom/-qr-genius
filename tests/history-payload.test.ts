import assert from 'node:assert/strict';
import { test } from 'node:test';
import type { QRType } from '../src/types';
import { restoreHistoryPayload } from '../src/utils/historyPayload';
import { formatPayload } from '../src/utils/qrFormatter';

const cases: Partial<Record<QRType, unknown>> = {
  url: 'https://example.org', text: 'A;B', phone: '+212555',
  wifi: { ssid: 'Guest;Room', password: 'a\\b:;', encryption: 'WPA', hidden: true },
  whatsapp: { countryCode: '+44', phoneNumber: '7700900000', message: 'Hello & welcome' },
  email: { email: 'demo@example.org', subject: 'A&B', body: 'Line 1\nLine 2' },
  sms: { phoneNumber: '+12345', message: 'Desk: arrival\nsoon' },
  vcard: { firstName: 'Ali;', lastName: 'Ex,ample', notes: 'a\\b\nc', street: '12; Main', city: 'Rabat', company: 'Example' },
  maps: { locationType: 'address', address: 'Rabat, Morocco' },
  instagram: '@example', facebook: 'example', youtube: '@example',
};
for (const [key, raw] of Object.entries(cases)) {
  test('history preserves the encoded ' + key + ' value', () => {
    const type = key as QRType;
    const content = formatPayload(type, raw);
    const item = restoreHistoryPayload(type, content);
    assert.equal(item.type, type);
    assert.equal(formatPayload(item.type, item.payload), content);
  });
}
test('coordinate entries retain coordinate fields', () => {
  const item = restoreHistoryPayload('maps', 'https://www.google.com/maps/search/?api=1&query=34,-6');
  assert.deepEqual(item.payload, { locationType: 'coordinates', latitude: '34', longitude: '-6', address: '' });
});
test('a legacy payload that cannot round-trip remains editable as exact text', () => {
  assert.deepEqual(restoreHistoryPayload('wifi', 'WIFI:S:Legacy;;'), { type: 'text', payload: 'WIFI:S:Legacy;;' });
});
