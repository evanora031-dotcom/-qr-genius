import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

const read = (path: string) => readFileSync(new URL(path, import.meta.url), 'utf8');
const strip = (html: string) => html.replace(/<script[\s\S]*?<\/script>/gi, ' ').replace(/<[^>]+>/g, ' ').replace(/&[a-z]+;/gi, ' ');
const words = (value: string) => (value.match(/[\p{L}\p{N}]+(?:['’.-][\p{L}\p{N}]+)*/gu) || []).length;

test('WhatsApp and vCard practical guides are unique and prerendered in all supported languages', () => {
  const paths = {
    en: { whatsapp:'../dist/tools/whatsapp.html', business:'../dist/tools/business-vcard.html' },
    ar: { whatsapp:'../dist/ar/tools/whatsapp.html', business:'../dist/ar/tools/business-vcard.html' },
    fr: { whatsapp:'../dist/fr/tools/whatsapp.html', business:'../dist/fr/tools/business-vcard.html' },
    es: { whatsapp:'../dist/es/tools/whatsapp.html', business:'../dist/es/tools/business-vcard.html' }
  } as const;
  const markers = {
    en: { whatsapp:'Create a WhatsApp QR code customers can use with confidence', business:'Make a business card QR code that saves the right contact details' },
    ar: { whatsapp:'أنشئ رمز واتساب QR يسهل على العملاء استخدامه', business:'أنشئ رمز QR لبطاقة عمل يحفظ بيانات الاتصال الصحيحة' },
    fr: { whatsapp:'Créer un QR code WhatsApp simple pour vos clients', business:'Créer un QR code vCard qui enregistre les bonnes coordonnées' },
    es: { whatsapp:'Crea un código QR de WhatsApp fácil de usar para tus clientes', business:'Crea un código QR vCard que guarde los datos de contacto correctos' }
  } as const;
  for (const lang of ['en','ar','fr','es'] as const) {
    const wa=read(paths[lang].whatsapp), vc=read(paths[lang].business);
    assert.ok(wa.includes('tool-practical-guide'), lang+' WhatsApp guide is not in initial HTML');
    assert.ok(vc.includes('tool-practical-guide'), lang+' vCard guide is not in initial HTML');
    assert.ok(wa.includes(markers[lang].whatsapp), lang+' WhatsApp title missing');
    assert.ok(vc.includes(markers[lang].business), lang+' vCard title missing');
    const wg=wa.match(/<section id="tool-practical-guide"[\s\S]*?<\/section>/)?.[0] || '';
    const vg=vc.match(/<section id="tool-practical-guide"[\s\S]*?<\/section>/)?.[0] || '';
    assert.ok(wg.length>1000 && vg.length>1000, lang+' guide unexpectedly short');
    assert.notEqual(wg,vg,lang+' WhatsApp and vCard content must differ');
    if(lang==='en') {
      assert.ok(words(strip(wg))>=400, 'WhatsApp guide should contain at least 400 words');
      assert.ok(words(strip(vg))>=400, 'vCard guide should contain at least 400 words');
    }
  }
});
