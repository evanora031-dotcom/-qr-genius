import {readFile,writeFile,mkdir} from 'node:fs/promises';
import path from 'node:path';
import React from 'react';
import {renderToString} from 'react-dom/server';
import {Screen} from '../src/guest-cards/Screen';
import {languages} from '../src/guest-cards/model';
import {guestMetadata,pathFor} from '../src/guest-cards/metadata';

export async function buildGuestPages(dir:string,origin:string) {
  const template=await readFile(path.join(dir,'tools/guest-connect.html'),'utf8');
  const alternates=[...languages.map(lang=>[lang,origin+pathFor(lang)]),['x-default',origin+pathFor('en')]];
  const attrs=alternates.map(([lang,url])=>'rel="alternate" hreflang="'+lang+'" href="'+url+'"');
  const entries:string[]=[];
  for(const lang of languages){
    const route=pathFor(lang);
    const {url,title,names,properties,schema}=guestMetadata(lang,origin);
    const social = renderToString(React.createElement(React.Fragment, null,
      ...Object.entries({
        ...properties, 'og:type': 'website',
        'og:image': origin + '/og-guest.png'
      }).map(([property, content]) => React.createElement('meta', {key:property, property, content})),
      ...Object.entries({
        ...names, 'twitter:card': 'summary_large_image', 'twitter:image': origin + '/og-guest.png'
      }).map(([name, content]) => React.createElement('meta', {key:name, name, content}))
    ));
    const head=[social,'<title>'+title+'</title>','<link rel="canonical" href="'+url+'">',...attrs.map(a=>'<link '+a+'>'),'<script id="guest-connect-schema" type="application/ld+json">'+JSON.stringify(schema)+'</script>','<script id="guest-connect-faq-schema" type="application/ld+json">'+JSON.stringify(guestMetadata(lang,origin).faqSchema)+'</script>'].join('\n');
    const html=template.replace(/<html lang="en">/,'<html lang="'+lang+'" dir="'+(lang==='ar'?'rtl':'ltr')+'">').replace(/<title>.*?<\/title>|<meta name="description"[^>]*>|<link rel="canonical"[^>]*>/g,'').replace('</head>',head+'\n</head>').replace(/<main id="root">[\s\S]*?<\/main>/,()=>'<main id="root">'+renderToString(React.createElement(Screen,{initialLang:lang}))+'</main>');
    const file=path.join(dir,route+'.html');
    await mkdir(path.dirname(file),{recursive:true});await writeFile(file,html);
    entries.push('<url><loc>'+url+'</loc>'+attrs.map(a=>'<xhtml:link '+a+' />').join('')+'</url>');
  }
  return entries;
}
