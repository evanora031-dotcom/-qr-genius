import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

test('image resizer guide has distinct practical guidance in all supported languages',()=>{
 const source=readFileSync(new URL('../src/components/ResizeGuide.tsx',import.meta.url),'utf8');
 for(const marker of ['Real-world uses and common mistakes','استخدامات عملية وأخطاء شائعة','Usages pratiques et erreurs courantes','Usos prácticos y errores habituales'])assert.ok(source.includes(marker));
 for(const marker of ['Print and verify the final image','افحص الصورة قبل الاستخدام والطباعة','Vérifier avant utilisation ou impression','Comprueba el resultado antes de imprimir'])assert.ok(source.includes(marker));
 for(const marker of ['Keep the original file','احتفظ بالملف الأصلي','Conservez l’original','Conserva el original'])assert.ok(source.includes(marker));
 assert.ok(source.includes('transparent areas with white'));
 assert.ok(source.includes('high-contrast QR export'));
});
