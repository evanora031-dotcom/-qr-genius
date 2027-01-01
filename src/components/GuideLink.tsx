import React from 'react';
import {guideRoutes} from '../content/guideRoutes';
import type {Language,PageId} from '../types';

export function GuideLink({lang,tool}:{lang:Language;tool:PageId}) {
  if(lang!=='en' && lang!=='es') return null;
  const guide=guideRoutes.find(entry=>entry.key===tool);
  if(!guide) return null;
  return <aside className="my-6 rounded-xl border border-indigo-100 bg-indigo-50 p-5">
    <p className="mb-1 text-sm font-semibold text-slate-600">{lang==='es'?'Guía práctica':'Practical guide'}</p>
    <a className="font-semibold text-indigo-800 underline underline-offset-4" href={guide[lang]}>{guide.title[lang]}</a>
  </aside>;
}
