import React, { useEffect, useState } from 'react';
import type { Language, VCardData } from '../types';
import { cardPDF, palettes, renderCards, vcfText } from '../utils/cardExport';

const labels = {
  en: ['Design a business card', 'Front', 'Back', 'Add logo', 'Remove', 'Scan to save contact', 'Enter a name above or load the example.', 'Choose a PNG or JPEG up to 2 MB.', 'Could not export. Try shortening the contact details.', 'Print both pages at actual size. Scan a proof before printing in bulk.', 'Some lines are too long. Shorten them before printing.', 'Navy', 'Ivory', 'Violet'],
  ar: ['صمّم بطاقة عملك', 'الأمام', 'الخلف', 'إضافة شعار', 'إزالة', 'امسح لحفظ جهة الاتصال', 'أدخل الاسم أعلاه أو حمّل المثال.', 'اختر صورة PNG أو JPEG بحجم أقصاه ٢ ميغابايت.', 'تعذّر التصدير. جرّب اختصار بيانات الاتصال.', 'اطبع الصفحتين بالحجم الفعلي وجرّب مسح عينة قبل طباعة الكمية.', 'بعض الأسطر طويلة جدًا. اختصرها قبل الطباعة.', 'كحلي', 'عاجي', 'بنفسجي'],
  fr: ['Créer une carte de visite', 'Recto', 'Verso', 'Ajouter un logo', 'Retirer', 'Scannez pour enregistrer', 'Saisissez un nom ou chargez l’exemple.', 'Choisissez un PNG ou JPEG de 2 Mo maximum.', 'Échec de l’export. Essayez de raccourcir les coordonnées.', 'Imprimez les deux pages à taille réelle et testez un exemplaire.', 'Raccourcissez les lignes trop longues avant impression.', 'Marine', 'Ivoire', 'Violet'],
  es: ['Diseña una tarjeta de visita', 'Anverso', 'Reverso', 'Añadir logo', 'Quitar', 'Escanea para guardar', 'Introduce un nombre o carga el ejemplo.', 'Elige un PNG o JPEG de hasta 2 MB.', 'Error al exportar. Acorta los datos de contacto.', 'Imprime ambas páginas a tamaño real y prueba una copia.', 'Acorta las líneas demasiado largas antes de imprimir.', 'Marino', 'Marfil', 'Violeta']
};

function save(blob: Blob, filename: string) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 30000);
}

export function BusinessCards({data, content, lang}: {data: VCardData; content: string; lang: Language}) {
  const t = labels[lang];
  const [style, setStyle] = useState(0);
  const [logo, setLogo] = useState<HTMLImageElement | null>(null);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(0);
  const [preview, setPreview] = useState<Awaited<ReturnType<typeof renderCards>> | null>(null);
  const ready = Boolean(content && (data.firstName?.trim() || data.lastName?.trim()));
  useEffect(() => {
    let active = true;
    setPreview(null);
    setError(0);
    if (!ready) return;
    const timer = setTimeout(() => {
      renderCards(data, content, style, logo, t[5], lang === 'ar')
        .then(value => { if (active) setPreview(value); })
        .catch(() => { if (active) setError(8); });
    }, 180);
    return () => { active = false; clearTimeout(timer); };
  }, [data, content, style, logo, lang, ready, t]);

  async function upload(file: File) {
    setError(0);
    if (!['image/png','image/jpeg'].includes(file.type) || file.size > 2*1024*1024) return setError(7);
    setLoading(true);
    const url = URL.createObjectURL(file);
    try {
      const image = new Image();
      image.src = url;
      await image.decode();
      if (!image.width || image.width * image.height > 16000000) throw Error();
      setLogo(image);
    } catch { setError(7); }
    finally { URL.revokeObjectURL(url); setLoading(false); }
  }

  async function download() {
    if (!preview) return;
    setSaving(true);
    try { save(await cardPDF(preview.images), 'business-card.pdf'); }
    catch { setError(8); }
    finally { setSaving(false); }
  }

  const button = 'min-h-11 rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-slate-800 disabled:opacity-50';
  return (
    <section className="space-y-4 rounded-2xl border border-slate-200 bg-white p-4 min-w-0">
      <h2 className="text-lg font-bold text-slate-900">{t[0]}</h2>
      <div className="flex flex-wrap gap-2">
        {palettes.map(([bg], i) => (
          <button type="button" key={bg} aria-pressed={style === i} onClick={() => setStyle(i)}
            className={button + (style === i ? ' ring-2 ring-indigo-600' : '')}>
            <span className="inline-block h-3 w-3 rounded-full border border-black/10 me-2" style={{backgroundColor:bg}} />{t[11+i]}
          </button>
        ))}
      </div>
      <div className="flex flex-wrap gap-2 items-center">
        <label className={button + ' relative overflow-hidden cursor-pointer focus-within:ring-2 focus-within:ring-indigo-600'}>
          {loading ? '…' : t[3]}
          <input className="absolute inset-0 opacity-0 cursor-pointer w-full h-full" type="file" disabled={loading}
            accept="image/png,image/jpeg" onChange={e => {
              const file = e.target.files?.[0];
              e.target.value = '';
              if (file) void upload(file);
            }} />
        </label>
        {logo && <button type="button" disabled={loading} className={button} onClick={() => setLogo(null)}>{t[4]}</button>}
        <span className="text-xs text-slate-600" dir="ltr">PNG / JPEG · 2 MB</span>
      </div>
      {!ready && <p className="text-sm text-slate-600">{t[6]}</p>}
      {error > 0 && <p role="alert" className="text-sm text-rose-700">{t[error]}</p>}
      {ready && preview && <>
        {preview.images.map((src,i) => <figure key={i}>
          <figcaption className="text-sm font-semibold text-slate-700 mb-1">{t[i+1]}</figcaption>
          <img src={src} alt={t[i+1]} width={1350} height={750} className="w-full rounded-lg shadow-sm" />
        </figure>)}
        <p className="text-sm text-slate-600"><bdi>90 × 50 mm</bdi> · {t[9]}</p>
        {preview.overflow && <p role="alert" className="text-sm text-rose-700">{t[10]}</p>}
      </>}
      <div className="flex gap-3">
        <button type="button" disabled={!ready || !preview || preview.overflow || loading || saving}
          className="min-h-11 flex-1 rounded-xl bg-indigo-700 text-white font-bold disabled:opacity-50" onClick={download}>{saving ? '…' : '↓ PDF'}</button>
        <button type="button" className={button + ' flex-1'} disabled={!ready}
          onClick={() => save(new Blob([vcfText(content)], {type:'text/vcard;charset=utf-8'}),'contact.vcf')}>↓ VCF</button>
      </div>
    </section>
  );
}
