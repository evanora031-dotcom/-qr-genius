import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {test} from 'node:test';
const read=(path:string)=>readFileSync(new URL(path,import.meta.url),'utf8');
test('About page explains project maintenance, languages and support in all locales',()=>{
 const paths={en:'../dist/about.html',ar:'../dist/ar/about.html',fr:'../dist/fr/about.html',es:'../dist/es/about.html'} as const;
 const markers={
  en:['Project development and feedback','independent web project','support@getqrgenius.com'],
  ar:['تطوير المشروع وملاحظات المستخدمين','كمشروع ويب مستقل','support@getqrgenius.com'],
  fr:['Évolution du projet et retours','projet web indépendant','support@getqrgenius.com'],
  es:['Desarrollo del proyecto y comentarios','proyecto web independiente','support@getqrgenius.com']
 } as const;
 for(const lang of ['en','ar','fr','es'] as const){const html=read(paths[lang]);for(const marker of markers[lang])assert.ok(html.includes(marker),lang+' About page missing '+marker);}
});
test('Terms page states liability limits and third-party destination responsibility',()=>{
 const paths=['../dist/terms.html','../dist/ar/terms.html','../dist/fr/terms.html','../dist/es/terms.html'];
 const markers=['Limitation of Liability','حدود المسؤولية','Limitation de responsabilité','Limitación de responsabilidad'];
 const availability=['Service Availability and Third-Party Destinations','توفر الخدمة والوجهات الخارجية','Disponibilité du service et destinations tierces','Disponibilidad del servicio y destinos de terceros'];
 for(let i=0;i<paths.length;i++){const html=read(paths[i]);assert.ok(html.includes(markers[i]));assert.ok(html.includes(availability[i]));}
});
