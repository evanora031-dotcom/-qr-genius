import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

const read=(path:string)=>readFileSync(new URL(path,import.meta.url),'utf8');

test('image and PDF tools include localized, tool-specific FAQ content',()=>{
 const faq=read('../src/components/ImagePdfFAQs.tsx');
 for(const lang of ['en','ar','fr','es'])assert.ok(faq.includes(lang+':{')||faq.includes(lang+': {'), 'missing locale '+lang);
 for(const page of ['image-resizer','image-compressor','images-to-pdf','pdf-merge'])assert.ok(faq.includes("'"+page+"'"),'missing page '+page);
 assert.ok(faq.includes('20 MB')&&faq.includes('60 MB'));
 assert.ok(faq.includes('OCR'));
 assert.ok(faq.includes('browser')&&faq.includes('المتصفح')&&faq.includes('navigateur')&&faq.includes('navegador'));
 const compressor=read('../src/pages/ImageCompressor.tsx');
 assert.equal((compressor.match(/<ImagePdfFAQs/g)||[]).length,1,'compressor should render one FAQ group');
 assert.ok(!compressor.includes('COMPRESSOR_FAQ'),'legacy duplicate FAQ removed');
 for(const [path,page] of [
  ['../src/pages/ImageResizer.tsx','image-resizer'],
  ['../src/pages/ImageCompressor.tsx','image-compressor'],
  ['../src/pages/ImagesToPdf.tsx','images-to-pdf'],
  ['../src/pages/PdfMerge.tsx','pdf-merge']
 ] as const){
  const source=read(path);
  assert.ok(source.includes("page='"+page+"'")||source.includes('page="'+page+'"'),page+' FAQ component not rendered');
 }
});
