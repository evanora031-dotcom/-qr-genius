import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

const read=(path:string)=>readFileSync(new URL(path,import.meta.url),'utf8');
const strip=(html:string)=>html.replace(/<script[\s\S]*?<\/script>/gi,' ').replace(/<[^>]+>/g,' ');
const count=(value:string)=>(value.match(/[\p{L}\p{N}]+(?:['’.-][\p{L}\p{N}]+)*/gu)||[]).length;

test('Guest Connect has substantial localized content and FAQ schema in prerendered HTML',()=>{
 const files={en:'../dist/tools/guest-connect.html',ar:'../dist/ar/tools/guest-connect.html',fr:'../dist/fr/tools/guest-connect.html',es:'../dist/es/tools/guest-connect.html'} as const;
 const markers={
  en:['A practical guide to multilingual guest request QR cards','Where room request cards are useful','Setup mistakes to avoid','Print and test each room card','Privacy, links and guest expectations'],
  ar:['دليل إعداد بطاقات طلبات النزلاء متعددة اللغات','أين تفيد بطاقات طلبات الغرف؟','أخطاء يجب تجنبها عند الإعداد','طباعة بطاقة كل غرفة واختبارها','الخصوصية وروابط البطاقات وتوقعات النزلاء'],
  fr:['Guide des cartes de demandes clients multilingues','Où utiliser les cartes de demande','Erreurs de configuration à éviter','Imprimer et tester chaque carte','Confidentialité et attentes des clients'],
  es:['Guía de tarjetas multilingües para solicitudes de huéspedes','Dónde utilizar las tarjetas de solicitud','Errores de configuración que debes evitar','Imprime y prueba cada tarjeta','Privacidad y expectativas de los huéspedes']
 } as const;
 for(const lang of ['en','ar','fr','es'] as const){
  const html=read(files[lang]);
  for(const marker of markers[lang])assert.ok(html.includes(marker),lang+' missing guide content: '+marker);
  assert.ok(html.includes('guest-connect-guide'),lang+' SEO guide missing from initial HTML');
  const scripts=[...html.matchAll(/<script id="guest-connect-faq-schema" type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
  assert.equal(scripts.length,1,lang+' should have one FAQ schema');
  const faq=JSON.parse(scripts[0][1]);
  assert.equal(faq['@type'],'FAQPage');
  assert.equal(faq.mainEntity.length,5);
  for(const item of faq.mainEntity){
   assert.ok(html.includes(item.name),lang+' FAQ question not visible: '+item.name);
   assert.ok(html.includes(item.acceptedAnswer.text),lang+' FAQ answer not visible: '+item.name);
  }
  const appScripts=[...html.matchAll(/<script id="guest-connect-schema" type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
  assert.equal(JSON.parse(appScripts[0][1])['@type'],'WebApplication');
 }
 const en=read(files.en);
 const guide=en.match(/<article id="guest-connect-guide"[\s\S]*?<\/article>/)?.[0]||'';
 assert.ok(count(strip(guide))>=400,'English Guest Connect guide must contain at least 400 words');
 const description=en.match(/<meta name="description" content="([^"]+)"/)?.[1]||'';
 assert.ok(description.length>80 && !description.includes('A riad, hotel') ,'Meta description should be concise and distinct from opening copy');
});
