import React from 'react';
import type { Language } from '../types';

const copy = {
  en: { heading: 'Try a website QR code', text: 'Use Guest Connect as the destination. Download the PNG and scan it with your phone to open this page:', action: 'Use example link' },
  fr: { heading: 'Essayer un QR code de site web', text: 'Prenez Guest Connect comme destination. Téléchargez le PNG et scannez-le avec votre téléphone pour ouvrir cette page :', action: 'Utiliser ce lien' },
  es: { heading: 'Prueba un código QR para un sitio web', text: 'Usa Guest Connect como destino. Descarga el PNG y escanéalo con tu móvil para abrir esta página:', action: 'Usar enlace de ejemplo' },
  ar: { heading: 'جرّب رمز QR لرابط موقع', text: 'استخدم صفحة بطاقات النزلاء كمثال. نزّل الرمز بصيغة PNG وامسحه بكاميرا هاتفك لفتح هذه الصفحة.', action: 'استخدم رابط المثال' },
};

export function UrlExample({ lang, onUse, disabled }: {
  lang: Language;
  onUse?: (url: string) => void;
  disabled?: boolean;
}) {
  const labels = copy[lang];
  const path = (lang === 'en' ? '' : '/' + lang) + '/tools/guest-connect';
  const url = 'https://getqrgenius.com' + path;
  return (
    <section className="space-y-2 rounded-xl border border-slate-200 bg-white p-4 text-sm text-slate-700">
      <h2 className="font-bold text-slate-900">{labels.heading}</h2>
      <p>{labels.text}</p>
      <a href={path} className="break-all text-indigo-700 underline"><bdi dir="ltr">{url}</bdi></a>
      {onUse && <div>
        <button type="button" disabled={disabled} onClick={() => onUse(url)}
          className="min-h-11 rounded-lg border border-indigo-700 px-3 font-semibold text-indigo-700 disabled:border-slate-300 disabled:text-slate-500">
          {labels.action}
        </button>
      </div>}
    </section>
  );
}
