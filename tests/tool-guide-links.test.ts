import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { test } from 'node:test';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { ToolLandingPage } from '../src/pages/ToolLandingPage';

const articles = {
  ar: {
    wifi: '/blog/wifi-qr-code-for-guests',
    whatsapp: '/blog/whatsapp-qr-code-for-customers',
    business: '/blog/business-card-qr-code-guide'
  },
  en: {
    wifi: '/en/blog/how-to-make-wifi-qr-code-for-guests',
    whatsapp: '/en/blog/how-to-create-whatsapp-qr-code-for-customers',
    business: '/en/blog/how-to-make-business-card-qr-code'
  }
} as const;

test('specialized QR tools link to existing canonical guides in Arabic and English', () => {
  for (const lang of ['ar', 'en'] as const) {
    for (const tool of ['wifi', 'whatsapp', 'business'] as const) {
      const href = articles[lang][tool];
      const markup = renderToStaticMarkup(React.createElement(ToolLandingPage, {
        tool, lang, onNavigate: () => {}, onHistoryUpdated: () => {}
      }));
      assert.ok(markup.includes('href="' + href + '"'), 'Missing ' + lang + ' guide link on ' + tool);
      const file = new URL('../public' + href + '.html', import.meta.url);
      assert.ok(existsSync(file), 'Missing guide file: ' + href);
      const html = readFileSync(file, 'utf8');
      assert.ok(html.includes('https://getqrgenius.com' + href), 'Missing canonical URL in ' + href);
    }
  }
});

test('English tool proofs and scanner link both ways in published HTML', () => {
  const readTool = (slug: string) => readFileSync(new URL('../dist/tools/' + slug + '.html', import.meta.url), 'utf8');
  const scanner = readTool('qr-scanner');
  for (const [tool, slug, example] of [
    ['url', 'url', '001-desk.png'],
    ['wifi', 'wifi', 'S:Cafe Guest;'],
    ['whatsapp', 'whatsapp', '?text='],
    ['business', 'business-vcard', 'FN:Alex Example'],
  ] as const) {
    const live = renderToStaticMarkup(React.createElement(ToolLandingPage, {
      tool, lang: 'en', onNavigate: () => {}, onHistoryUpdated: () => {}
    }));
    for (const html of [live, readTool(slug)]) {
      const section = html.split('data-print-check="' + tool + '"')[1]?.split('</div>')[0];
      assert.ok(section?.includes(example), slug);
      assert.ok(section?.includes('href="/tools/qr-scanner"'), slug);
    }
    assert.ok(scanner.includes('href="/tools/' + slug + '"'), slug);
  }
  assert.ok(readTool('url').includes('href="/tools/bulk-qr-generator"'));
  assert.ok(readTool('bulk-qr-generator').includes('href="/tools/qr-scanner"'));
});
