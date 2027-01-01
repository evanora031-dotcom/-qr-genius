import {mkdir,writeFile,readFile} from 'node:fs/promises';
import path from 'node:path';
import {guideRoutes} from '../src/content/guideRoutes';
import {guideCopy} from './guideCopy';

const css = `
*{box-sizing:border-box}body{margin:0;background:#f8fafc;color:#172033;font:17px/1.7 system-ui,sans-serif}
header,footer{background:white;padding:18px 5%;border-block:1px solid #e2e8f0}
nav,footer div{max-width:920px;margin:auto;display:flex;align-items:center;flex-wrap:wrap;gap:12px 24px}
nav a:first-child{margin-right:auto;color:#312e81;font-weight:850;text-decoration:none}
main{max-width:800px;margin:36px auto;padding:clamp(20px,5vw,52px);border:1px solid #e2e8f0;border-radius:22px;background:white}
h1,h2{line-height:1.22;letter-spacing:-.025em;text-wrap:balance}
h1{font-size:clamp(30px,5vw,44px);margin:12px 0 20px}h2{font-size:24px;margin:36px 0 12px}
a{color:#4338ca;text-underline-offset:4px}a:hover{color:#312e81}
small{font-weight:650;color:#475569}.lead{color:#475569;font-size:19px}
.cta{background:#4338ca;display:inline-block;border-radius:12px;padding:12px 20px;color:white;text-decoration:none;font-weight:700}
.cta:hover{background:#312e81;color:white}pre{overflow:auto;background:#f1f5f9;border-radius:12px;padding:16px;font-size:15px}
li{padding:4px 0}li::marker{color:#4338ca;font-weight:700}
aside,section{border-top:1px solid #e2e8f0;margin-top:24px}
@media(max-width:720px){main{margin:0;border:0;border-radius:0}}
`;
const esc=(s:string)=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
function block(s:string) {
  if(s.startsWith('#')) return '<h2>'+esc(s.slice(1))+'</h2>';
  if(s.startsWith('@')) return '<pre><code>'+esc(s.replace(/^@/gm,''))+'</code></pre>';
  if(s.startsWith('1 ')) return '<ol>'+s.split('\n').map(line=>'<li>'+esc(line.replace(/^\d+ /,''))+'</li>').join('')+'</ol>';
  return '<p>'+esc(s)+'</p>';
}

export async function buildGuides(dir:string, origin:string) {
  const date='2027-01-01';
  const brand={'@type':'Organization',name:'QR Genius',url:origin+'/'};
  for(const lang of ['en','es'] as const) {
    const es=lang==='es';
    const prefix=es?'/es':'';
    const index='/'+lang+'/blog/';
    const folder=path.join(dir,index);
    await mkdir(folder,{recursive:true});
    const title=es?'Guías prácticas de códigos QR':'Practical QR code guides';
    const desc=es?'Aprende a escanear códigos QR, generar lotes desde CSV y preparar tarjetas para tu negocio.':'Learn how to scan QR codes, create batches from CSV and print cards for your business.';
    const page=(route:string,h:string,d:string,body:string,schema?:object,other?:string)=>`<!doctype html>
<html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(h)} | QR Genius</title><meta name="description" content="${esc(d)}">
<link rel="canonical" href="${origin+route}"><link rel="icon" href="/favicon.svg">
<meta property="og:type" content="${schema?'article':'website'}"><meta property="og:title" content="${esc(h)}"><meta property="og:description" content="${esc(d)}"><meta property="og:url" content="${origin+route}">
<meta name="twitter:title" content="${esc(h)}"><meta name="twitter:description" content="${esc(d)}">
${schema?'<script type="application/ld+json">'+JSON.stringify(schema).replaceAll('<','\\u003c')+'</script>':''}
<style>${css}</style></head><body>
<header><nav><a href="${prefix}/">QR Genius</a><a href="${index}">${es?'Guías':'Guides'}</a>${other?'<a lang="'+(es?'en':'es')+'" href="'+other+'">'+(es?'English':'Español')+'</a>':''}</nav></header>
<main>${body}</main><footer><div><a href="${prefix}/privacy">${es?'Privacidad':'Privacy'}</a><a href="${prefix}/contact">${es?'Contacto':'Contact'}</a></div></footer></body></html>`;
    let cards='';
    for(const [i,r] of guideRoutes.entries()) {
      const content=guideCopy[r.key][lang];
      const heading=r.title[lang];
      const url=origin+r[lang];
      const schema={'@context':'https://schema.org','@type':'Article',mainEntityOfPage:url,headline:heading,description:content.description,inLanguage:lang,author:brand,publisher:brand,datePublished:date,dateModified:date,image:origin+'/og-image.png'};
      const related=guideRoutes[[3,0,1,0,2,0][i]];
      const body=`<article><small>QR Genius · <time datetime="${date}">${es?'1 de enero de 2027':'January 1, 2027'}</time></small>
<h1>${esc(heading)}</h1><p class="lead">${esc(content.description)}</p><a class="cta" href="${prefix+r.tool}">${esc(content.action)}</a>
${content.sections.map(block).join('\n')}</article>
<aside><h2>${es?'También te puede servir':'Related guide'}</h2><a href="${related[lang]}">${esc(related.title[lang])}</a></aside>`;
      await writeFile(path.join(dir,r[lang]+'.html'),page(r[lang],heading,content.description,body,schema,es?r.en:r.es));
      cards+='<section><h2><a href="'+r[lang]+'">'+esc(heading)+'</a></h2><p>'+esc(content.description)+'</p></section>';
    }
    if(es) await writeFile(path.join(folder,'index.html'),page(index,title,desc,'<h1>'+title+'</h1><p>'+desc+'</p>'+cards));
    else {
      // Keep the previously published English article links and their dates.
      const old=await readFile(path.join(dir,'..','public','en','blog','index.html'),'utf8');
      const archive=old.match(/<article>.*?<\/article>/gs);
      if(!archive?.length) throw Error('English guide archive missing');
      await writeFile(path.join(folder,'index.html'),page(index,title,desc,'<h1>'+title+'</h1><p>'+desc+'</p>'+cards+archive.join('')));
    }
  }
}
