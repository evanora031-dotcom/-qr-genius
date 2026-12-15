import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

const read = (path: string) => readFileSync(new URL(path, import.meta.url), 'utf8');

test('home and trust pages expose their real content before JavaScript loads', () => {
  const home = read('../dist/index.html');
  assert.match(home, /Designed for Real-World Scenarios/);
  assert.match(home, /How QR GENIUS Works in 3 Steps/);

  const about = read('../dist/about.html');
  assert.match(about, /Why Does the Internet Need Another QR Code Generator\?/);
  assert.match(about, /Engineering Standards/);
  assert.match(about, /Privacy on Your Device/);

  const contact = read('../dist/contact.html');
  assert.match(contact, /Contact QR GENIUS/);
  assert.match(contact, /support@getqrgenius\.com/);
  assert.match(contact, /Cloudflare Turnstile/);

  const privacy = read('../dist/privacy.html');
  assert.match(privacy, /Third-Party Services and Advertising/);
  assert.match(privacy, /PostHog/);
  assert.match(privacy, /localStorage/);
  assert.match(privacy, /Resend/);

  const terms = read('../dist/terms.html');
  assert.match(terms, /Terms of Service/);
  assert.match(terms, /Disclaimer of Warranty/);
  assert.match(terms, /Prohibited Use/);

  const faq = read('../dist/faq.html');
  assert.match(faq, /Frequently Asked Questions/);
  assert.match(faq, /What is the difference between a Static and Dynamic QR code\?/);
});

test('localized trust pages include localized visible breadcrumbs and substantive content', () => {
  const samples = [
    { lang: 'ar', file: '../dist/ar/about.html', heading: 'عن كيو آر جينيوس', crumb: 'الرئيسية' },
    { lang: 'fr', file: '../dist/fr/privacy.html', heading: 'Politique de confidentialité', crumb: 'Accueil' },
    { lang: 'es', file: '../dist/es/terms.html', heading: 'Términos del servicio', crumb: 'Inicio' }
  ];
  for (const sample of samples) {
    const html = read(sample.file);
    assert.ok(html.includes(sample.heading), sample.lang + ' trust page is missing its translated heading');
    assert.ok(html.includes(sample.crumb), sample.lang + ' trust page is missing its localized breadcrumb');
    assert.match(html, /aria-current="page"/, sample.lang + ' trust page is missing the current breadcrumb item');
  }
});
