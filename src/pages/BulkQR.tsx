import {GuideLink} from '../components/GuideLink';
import React, {useEffect, useMemo, useRef, useState} from 'react';
import type {Language} from '../types';
import {SEO_METADATA} from '../utils/seo';
import {parseBatch, makeZip, maxBytes} from '../utils/bulkQR';

const sample = 'name,url\nMenu,https://example.com/menu\nContact,https://example.com/contact\n';
const labels = {
  en: {
    list:'One link per line', upload:'Choose CSV', example:'Download CSV template', clear:'Clear', review:'Review links', generate:'Create ZIP', download:'Download ZIP', cancel:'Cancel',
    help:'Use one URL per line or a CSV with a url column and an optional name column. Quote values containing commas. Files are numbered in order, even when names repeat.',
    privacy:'Generated on your device. Links are not visited or uploaded. Test a sample before printing.',
    size:'Maximum input size is 512 KB.', limit:'Use up to 100 links per batch. Split the list to continue.', format:'Check your CSV. Use the template and save as UTF-8.',
    invalid:'Check the web address and columns. Use up to 2,000 characters per URL.', failed:'Could not create ZIP. Try fewer or shorter links.', ready:'Ready', row:'Row'
  },
  ar: {
    list:'رابط واحد في كل سطر', upload:'اختيار ملف CSV', example:'تنزيل نموذج CSV', clear:'مسح', review:'مراجعة الروابط', generate:'إنشاء ملف ZIP', download:'تنزيل ملف ZIP', cancel:'إلغاء',
    help:'ضع رابطًا في كل سطر أو استخدم ملف CSV بعمود url وعمود اختياري name. أحط القيم التي تتضمن فواصل بعلامتي اقتباس. تُرقّم الصور بالترتيب حتى لو تكررت الأسماء.',
    privacy:'تُنشأ الرموز على جهازك دون زيارة الروابط أو إرسالها. جرّب مسح عينة قبل الطباعة.',
    size:'الحد الأقصى للإدخال 512 كيلوبايت.', limit:'الحد الأقصى 100 رابط في الدفعة. قسّم القائمة للمتابعة.', format:'راجع تنسيق CSV. استخدم النموذج واحفظ الملف بترميز UTF-8.',
    invalid:'راجع الرابط والأعمدة. الحد الأقصى 2000 حرف للرابط.', failed:'تعذّر إنشاء الملف. جرّب روابط أقصر أو دفعة أصغر.', ready:'جاهز', row:'الصف'
  },
  fr: {
    list:'Un lien par ligne', upload:'Choisir un CSV', example:'Télécharger le modèle CSV', clear:'Effacer', review:'Vérifier les liens', generate:'Créer le ZIP', download:'Télécharger le ZIP', cancel:'Annuler',
    help:'Un lien par ligne ou un CSV avec la colonne url et la colonne facultative name. Entourez de guillemets les valeurs contenant une virgule. Chaque fichier est numéroté, même si les noms se répètent.',
    privacy:'Création sur votre appareil, sans envoyer ni visiter les liens. Testez un exemplaire avant impression.',
    size:'Taille maximale de 512 Ko.', limit:'Limite de 100 liens par lot. Divisez votre liste.', format:'Vérifiez le CSV. Utilisez le modèle et enregistrez en UTF-8.',
    invalid:'Vérifiez le lien et les colonnes. Limite de 2 000 caractères par URL.', failed:'Création impossible. Essayez moins de liens ou des liens plus courts.', ready:'Prêt', row:'Ligne'
  },
  es: {
    list:'Un enlace por línea', upload:'Elegir CSV', example:'Descargar plantilla CSV', clear:'Borrar', review:'Revisar enlaces', generate:'Crear ZIP', download:'Descargar ZIP', cancel:'Cancelar',
    help:'Usa un enlace por línea o un CSV con la columna url y la columna opcional name. Pon entre comillas los valores que contengan comas. Los archivos se numeran aunque los nombres se repitan.',
    privacy:'Los códigos se crean en tu dispositivo sin enviar ni visitar los enlaces. Prueba una muestra antes de imprimir.',
    size:'Tamaño máximo de 512 KB.', limit:'Máximo de 100 enlaces por lote. Divide la lista.', format:'Revisa el CSV. Usa la plantilla y guarda en UTF-8.',
    invalid:'Revisa el enlace y las columnas. Máximo de 2000 caracteres por URL.', failed:'No se pudo crear el ZIP. Prueba con menos enlaces o enlaces más cortos.', ready:'Listo', row:'Fila'
  }
};

export function BulkQR({lang}:{lang:Language}) {
  const t = labels[lang], meta = SEO_METADATA.bulk[lang];
  const [source,setSource] = useState('');
  const [csv,setCsv] = useState(false);
  const [error,setError] = useState<'format'|'size'|'failed'|null>(null);
  const [progress,setProgress] = useState<number|null>(null);
  const [href,setHref] = useState('');
  const [reading,setReading] = useState(false);
  const job = useRef<AbortController|null>(null);
  const batch = useMemo(()=>parseBatch(source,csv),[source,csv]);
  const valid = batch.rows.filter(r=>r.url).length;
  const issue = error || batch.error;
  const busy = progress !== null || reading;

  useEffect(()=>()=>job.current?.abort(),[]);
  useEffect(()=>()=>{ if(href) URL.revokeObjectURL(href); },[href]);

  function reset() {
    job.current?.abort();
    job.current=null;
    setProgress(null);
    setReading(false);
    setError(null);
    setHref('');
  }

  async function choose(file:File) {
    reset();
    setSource('');
    setCsv(true);
    if(file.size>maxBytes) return setError('size');
    const task = new AbortController();
    job.current=task;
    setReading(true);
    try {
      const value = new TextDecoder('utf-8',{fatal:true}).decode(await file.arrayBuffer());
      if(!task.signal.aborted) {
        setSource(value);
        if(!value.trim()) setError('format');
      }
    } catch { if(!task.signal.aborted) setError('format'); }
    finally { if(!task.signal.aborted) setReading(false); }
  }

  async function generate() {
    if(busy || !valid || valid!==batch.rows.length) return;
    reset();
    const task = new AbortController();
    job.current=task;
    setProgress(0);
    try {
      const bytes = await makeZip(batch.rows,n=>{if(!task.signal.aborted) setProgress(n);},task.signal);
      if(!task.signal.aborted) setHref(URL.createObjectURL(new Blob([new Uint8Array(bytes)],{type:'application/zip'})));
    } catch { if(!task.signal.aborted) setError('failed'); }
    finally { if(!task.signal.aborted) setProgress(null); }
  }

  const control = 'inline-flex min-h-11 items-center justify-center rounded-xl px-4 py-2 text-sm font-bold focus-within:ring-4 focus-within:ring-indigo-300';
  const primary = control + ' bg-indigo-700 text-white hover:bg-indigo-800 disabled:opacity-50';
  return <article className="mx-auto max-w-4xl px-4 py-10 sm:py-16">
    <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">{meta.h1}</h1>
    <p className="mt-4 text-slate-600 leading-7">{meta.description}</p>
    <section className="mt-6 space-y-4 rounded-3xl bg-white border border-slate-200 p-4 sm:p-7 shadow-sm">
      <div className="flex flex-wrap items-center gap-2">
        <label className={control+' relative overflow-hidden border border-indigo-200 text-indigo-800'}>
          {t.upload}
          <input type="file" accept=".csv,text/csv" disabled={busy} className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
            onChange={event=>{ const file=event.target.files?.[0]; event.target.value=''; if(file) void choose(file); }} />
        </label>
        <a href={'data:text/csv;charset=utf-8,'+encodeURIComponent(sample)} download="qr-template.csv" className={control+' text-indigo-700 underline underline-offset-4'}>{t.example}</a>
      </div>
      <p className="text-sm leading-6 text-slate-600">{t.help}</p>
      <div className="flex flex-wrap gap-2">
        {[false,true].map(mode=><button key={String(mode)} type="button" disabled={busy} aria-pressed={csv===mode}
          onClick={()=>{reset();setCsv(mode);}} className={control+(csv===mode?' bg-indigo-100 text-indigo-900':' text-slate-600')}>{mode?'CSV':t.list}</button>)}
        <button type="button" className={control+' ms-auto text-slate-600'} onClick={()=>{reset();setSource('');setCsv(false);}}>{t.clear}</button>
      </div>
      <textarea dir="ltr" spellCheck={false} autoCapitalize="none" autoCorrect="off" aria-label={csv?'CSV':t.list} value={source} disabled={busy}
        onChange={event=>{reset();setSource(event.target.value);}} rows={6} placeholder={csv?sample:'https://example.com/menu\nhttps://example.com/contact'}
        className="block w-full rounded-xl border border-slate-300 bg-slate-50 p-4 font-mono text-sm text-slate-900 focus:ring-2 focus:ring-indigo-500" />
      {issue && <p role="alert" className="text-sm font-medium text-rose-700">{t[issue]}</p>}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-bold text-slate-900">{t.review}</h2>
        <span className="rounded-full bg-slate-100 px-3 py-1 text-sm text-slate-700">{t.ready} · <bdi>{valid} / 100</bdi></span>
      </div>
      {batch.rows.length>0 && <ol className="max-h-64 overflow-auto rounded-xl border border-slate-200 divide-y divide-slate-200">
        {batch.rows.map(entry=><li key={entry.row} className={'px-3 py-2 text-sm '+(entry.url?'text-slate-700':'bg-rose-50 text-rose-800')}>
          <span className="font-semibold">{t.row} {entry.row} · <bdi dir="ltr" className="break-all">{entry.filename}</bdi></span>
          <p dir="ltr" className="break-all">{entry.url || entry.raw}</p>
          {!entry.url && <p>{t.invalid}</p>}
        </li>)}
      </ol>}
      {valid!==batch.rows.length && <p role="alert" className="text-sm text-rose-700">{t.invalid}</p>}
      <div className="flex flex-wrap items-center gap-3" aria-live="polite">
        {busy ? <>
          {progress!==null && <><progress className="flex-1 min-w-0 accent-indigo-700" value={progress} max={batch.rows.length} aria-label={t.generate}/><bdi>{progress} / {batch.rows.length}</bdi></>}
          <button className={control+' text-rose-700'} type="button" onClick={reset}>{t.cancel}</button>
        </> : href ?
          <a className={primary+' w-full'} download="qr-genius.zip" href={href}>{t.download} · {valid} PNG</a> :
          <button type="button" disabled={!valid || valid!==batch.rows.length} className={primary+' w-full'} onClick={generate}>{t.generate} · 768 × 768 px</button>}
      </div>
      <p className="text-sm text-slate-600">{t.privacy}</p>
    </section>
    <a className={control+' mt-4 text-indigo-700 underline underline-offset-4'} href={(lang==='en'?'':'/'+lang)+'/tools/qr-scanner'}>{SEO_METADATA.scanner[lang].h1}</a>
      <GuideLink lang={lang} tool="bulk" />
  </article>;
}
