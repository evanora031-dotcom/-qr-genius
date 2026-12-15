import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

const read = (path: string) => readFileSync(new URL(path, import.meta.url), 'utf8');
const strip = (html: string) => html.replace(/<script[\s\S]*?<\/script>/gi, ' ').replace(/<[^>]+>/g, ' ').replace(/&[a-z]+;/gi, ' ').replace(/&#\d+;/g, ' ');
const wordCount = (value: string) => (value.match(/[\p{L}\p{N}]+(?:['’.-][\p{L}\p{N}]+)*/gu) || []).length;

test('URL and Wi-Fi pages contain unique, substantial practical guides in all languages', () => {
  const paths = {
    en: { url: '../dist/tools/url.html', wifi: '../dist/tools/wifi.html' },
    ar: { url: '../dist/ar/tools/url.html', wifi: '../dist/ar/tools/wifi.html' },
    fr: { url: '../dist/fr/tools/url.html', wifi: '../dist/fr/tools/wifi.html' },
    es: { url: '../dist/es/tools/url.html', wifi: '../dist/es/tools/wifi.html' }
  } as const;
  const markers = {
    en: ['Practical ways to use a URL QR code', 'Common URL QR code mistakes', 'Printing and scan testing', 'What the QR code reveals'],
    ar: ['استخدامات عملية لرمز الرابط', 'أخطاء شائعة في رموز روابط المواقع', 'الطباعة واختبار المسح', 'ما الذي يكشفه رمز الرابط؟'],
    fr: ['Utilisations concrètes d’un QR code URL', 'Erreurs fréquentes avec les QR codes URL', 'Impression et test de lecture', 'Ce que révèle le QR code URL'],
    es: ['Usos prácticos de un código QR de URL', 'Errores habituales con códigos QR de URL', 'Impresión y prueba de escaneo', 'Qué revela el código QR de URL']
  } as const;
  for (const lang of ['en', 'ar', 'fr', 'es'] as const) {
    const urlHtml = read(paths[lang].url);
    const wifiHtml = read(paths[lang].wifi);
    for (const marker of markers[lang]) assert.ok(urlHtml.includes(marker), lang + ' URL page missing: ' + marker);
    assert.ok(urlHtml.includes('tool-practical-guide'), lang + ' URL guide missing from initial HTML');
    assert.ok(wifiHtml.includes('tool-practical-guide'), lang + ' Wi-Fi guide missing from initial HTML');
    const urlGuide = urlHtml.match(/<section id="tool-practical-guide"[\s\S]*?<\/section>/)?.[0] || '';
    const wifiGuide = wifiHtml.match(/<section id="tool-practical-guide"[\s\S]*?<\/section>/)?.[0] || '';
    assert.ok(urlGuide.length > 1000, lang + ' URL guide is too short');
    assert.ok(wifiGuide.length > 1000, lang + ' Wi-Fi guide is too short');
    assert.notEqual(urlGuide, wifiGuide, lang + ' URL and Wi-Fi guides must be unique');
    if (lang === 'en') {
      for (const [name, html] of [['URL', urlHtml], ['Wi-Fi', wifiHtml]] as const) {
        const start = html.indexOf('<section class="seo-static-content"');
        const nav = html.indexOf('<nav aria-label="Explore QR, image and PDF tools">', start);
        const body = strip(html.slice(start, nav > start ? nav : undefined));
        const count = wordCount(body);
        assert.ok(count >= 400 && count <= 700, name + ' page should contain 400–700 words; got ' + count);
      }
    }
  }
});
