import assert from 'node:assert/strict';
import test from 'node:test';
import { onRequest } from '../functions/_middleware';

const legacyRobotsPaths = [
  '/robots',
  '/robots/',
  '/en/robots',
  '/ar/robots',
  '/fr/robots',
  '/es/robots',
  '/ar/robots/',
];

for (const pathname of legacyRobotsPaths) {
  test(`redirects ${pathname} to the canonical robots.txt resource`, async () => {
    let nextCalled = false;
    const response = await onRequest({
      request: new Request(`https://getqrgenius.com${pathname}`),
      next: async () => {
        nextCalled = true;
        return new Response('next');
      },
    });

    assert.equal(response.status, 301);
    assert.equal(new URL(response.headers.get('Location') || '').pathname, '/robots.txt');
    assert.equal(nextCalled, false);
  });
}
