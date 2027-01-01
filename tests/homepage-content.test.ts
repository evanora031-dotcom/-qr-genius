import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { homeFaqByLanguage } from '../src/content/homeFaq';

const read = (path: string) => readFileSync(new URL(path, import.meta.url), 'utf8');

test('homepage explains static and dynamic QR codes and real-world uses in every language', () => {
  const paths = {
    en: '../dist/index.html',
    ar: '../dist/ar/index.html',
    fr: '../dist/fr/index.html',
    es: '../dist/es/index.html'
  } as const;
  const markers = {
    en: ['Static QR code', 'Dynamic QR code', 'Restaurant menus', 'Hotel guest Wi-Fi', 'Business cards'],
    ar: ['رمز QR ثابت', 'رمز QR ديناميكي', 'قوائم المطاعم', 'شبكات ضيوف الفنادق', 'بطاقات العمل'],
    fr: ['QR code statique', 'QR code dynamique', 'Menus de restaurant', 'Wi-Fi des hôtels', 'Cartes de visite'],
    es: ['Código QR estático', 'Código QR dinámico', 'Menús de restaurantes', 'Wi-Fi para huéspedes', 'Tarjetas de visita']
  } as const;
  for (const lang of ['en', 'ar', 'fr', 'es'] as const) {
    const html = read(paths[lang]);
    assert.ok(html.includes('id="quick-link"'));
    assert.ok(!html.includes('&amp;amp;'));
    for (const marker of markers[lang]) assert.ok(html.includes(marker), lang + ' homepage missing: ' + marker);
  }
});

test('all six homepage FAQ answers are visible and match FAQPage JSON-LD', () => {
  for (const lang of ['en', 'ar', 'fr', 'es'] as const) {
    const file = lang === 'en' ? '../dist/index.html' : `../dist/${lang}/index.html`;
    const html = read(file);
    const scripts = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
    const schemas = scripts.map(match => JSON.parse(match[1]));
    const faq = schemas.find(schema => schema['@type'] === 'FAQPage');
    assert.ok(faq, lang + ' homepage is missing FAQPage schema');
    assert.equal(faq.mainEntity.length, 6, lang + ' homepage should have six FAQ entries');
    for (const item of homeFaqByLanguage[lang]) {
      assert.ok(html.includes(item.question), lang + ' FAQ question is not visible: ' + item.question);
      assert.ok(html.includes(item.answer), lang + ' FAQ answer is not visible: ' + item.question);
      assert.ok(faq.mainEntity.some((entry: { name: string; acceptedAnswer?: { text?: string } }) =>
        entry.name === item.question && entry.acceptedAnswer?.text === item.answer
      ), lang + ' FAQ schema does not match visible content: ' + item.question);
    }
  }
});

test('the four quick formats come before scanner and bulk links on every homepage', () => {
  for (const prefix of ['', '/ar', '/fr', '/es']) {
    const html = read('../dist' + prefix + '/index.html');
    const start = html.indexOf('<h1');
    const field = html.indexOf('id="quick-link"', start);
    assert.ok(start >= 0 && field > start);
    const choices = html.slice(start, field);
    assert.equal(choices.match(/aria-pressed="true"/g)?.length, 1);
    assert.equal(choices.match(/aria-pressed="false"/g)?.length, 3);
    for (const gradient of ['url-globe-grad', 'wifi-dot-grad', 'wa-bubble-grad', 'vcard-body']) {
      const ids = Array.from(html.matchAll(/id="([^"]+)"/g), m => m[1]).filter(id => id.endsWith('-' + gradient));
      assert.equal(new Set(ids).size, ids.length, 'Gradient IDs must be unique for ' + gradient);
      assert.ok(ids.some(id => choices.includes('url(#' + id + ')')), 'Missing quick icon ' + gradient);
    }
    for (const name of ['URL', 'Wi-Fi', prefix === '/ar' ? 'واتساب' : 'WhatsApp', 'vCard']) {
      assert.ok(choices.includes(name), prefix + ' missing ' + name);
    }
    for (const slug of ['qr-scanner', 'bulk-qr-generator']) {
      assert.ok(html.indexOf('href="' + prefix + '/tools/' + slug + '"', field) > field);
    }
  }
});

test('home includes localized color options, a marked example and the full studio', () => {
  for (const [prefix, label, sample] of [
    ['', 'QR color', 'Example'], ['/ar', 'لون الرمز', 'مثال'],
    ['/fr', 'Couleur', 'Exemple'], ['/es', 'Color del QR', 'Ejemplo']
  ]) {
    const html = read('../dist' + prefix + '/index.html');
    const palette = html.split('aria-label="' + label + '"')[1]?.split('type="submit"')[0];
    assert.ok(palette, label);
    assert.equal(palette.match(/aria-pressed="true"/g)?.length, 1);
    assert.equal(palette.match(/aria-pressed="false"/g)?.length, 3);
    assert.ok(html.includes(sample + ' · <bdi>getqrgenius.com</bdi>'));
    assert.ok(html.includes('href="' + prefix + '/generator"'));
  }
});

test('each homepage has a single set of six task links with the correct locale', () => {
  for (const prefix of ['', '/ar', '/fr', '/es']) {
    const html = read('../dist' + prefix + '/index.html');
    const cards = html.split('data-quick-tools="primary"')[1]?.split('</section>')[0];
    assert.ok(cards);
    const hrefs = [...cards.matchAll(/href="([^"]+)"/g)].map(match => match[1]);
    for (const slug of ['menu-qr-code','wifi','business-vcard','whatsapp','url','guest-connect']) {
      const url = prefix + '/tools/' + slug;
      assert.equal(hrefs.filter(href => href === url).length, 1, url);
    }
  }
});
