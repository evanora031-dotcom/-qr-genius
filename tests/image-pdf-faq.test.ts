import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {test} from 'node:test';
const read=(path:string)=>readFileSync(new URL(path,import.meta.url),'utf8');
test('image and PDF pages expose localized FAQs matching FAQPage schema',()=>{
 const pages=['image-resizer','image-compressor','images-to-pdf','pdf-merge'] as const;
 const langs=['en','ar','fr','es'] as const;
 for(const lang of langs)for(const page of pages){
  const prefix=lang==='en'?'../dist/':'../dist/'+lang+'/';
  const route=page==='pdf-merge'?'tools/merge-pdf':'tools/'+page;
  const html=read(prefix+route+'.html');
  const schema=[...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map(x=>JSON.parse(x[1])).find(x=>x['@type']==='FAQPage');
  assert.ok(schema,lang+' '+page+' missing FAQPage schema');
  assert.equal(schema.mainEntity.length,4,lang+' '+page+' should have four FAQs');
  for(const item of schema.mainEntity){
   assert.ok(html.includes(item.name),lang+' '+page+' question missing from visible HTML: '+item.name);
   assert.ok(html.includes(item.acceptedAnswer.text),lang+' '+page+' answer missing from visible HTML: '+item.name);
  }
 }
});
