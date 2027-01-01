import {GuideLink} from '../components/GuideLink';
import React, { useCallback, useEffect, useRef, useState } from 'react';
import type { Language } from '../types';
import { SEO_METADATA } from '../utils/seo';
import { readFrame, webDestination } from '../utils/scan';

const copy = {
  en: {
    image:'Choose image', camera:'Start camera', stop:'Stop camera', result:'Scan result', open:'Open link', copy:'Copy', copied:'Copied', clear:'Clear',
    local:'Images and video stay on this device. Links never open automatically.',
    help:'Keep the entire QR code in view, including its white border. For a screenshot with several codes, crop it to just one.',
    cameraError:'Camera unavailable. Allow camera access or choose an image instead.', imageError:'Choose a readable PNG, JPEG or WebP up to 10 MB.',
    missing:'No QR code found. Try a clearer image or crop closer.', busy:'Reading image…', live:'Looking for a QR code…', failed:'Select the result and copy it manually.'
  },
  ar: {
    image:'اختيار صورة', camera:'تشغيل الكاميرا', stop:'إيقاف الكاميرا', result:'نتيجة المسح', open:'فتح الرابط', copy:'نسخ', copied:'تم النسخ', clear:'مسح النتيجة',
    local:'تبقى الصور والفيديو على جهازك. لا تُفتح الروابط تلقائيًا.',
    help:'أظهر الرمز كاملًا مع الإطار الأبيض حوله. إذا كانت لقطة الشاشة تحتوي على عدة رموز، فقصّها لتحتوي على رمز واحد.',
    cameraError:'تعذّر تشغيل الكاميرا. اسمح باستخدامها أو اختر صورة.', imageError:'اختر صورة سليمة بصيغة PNG أو JPEG أو WebP بحجم لا يتجاوز 10 ميغابايت.',
    missing:'لم نعثر على رمز QR. جرّب صورة أوضح أو قصّها حول الرمز.', busy:'جارٍ قراءة الصورة…', live:'جارٍ البحث عن رمز QR…', failed:'حدّد النتيجة وانسخها يدويًا.'
  },
  fr: {
    image:'Choisir une image', camera:'Activer la caméra', stop:'Arrêter la caméra', result:'Résultat', open:'Ouvrir le lien', copy:'Copier', copied:'Copié', clear:'Effacer',
    local:'Les images et la vidéo restent sur cet appareil. Aucun lien ne s’ouvre automatiquement.',
    help:'Cadrez le QR code entier avec sa marge blanche. Si la capture contient plusieurs codes, recadrez-la sur un seul.',
    cameraError:'Caméra indisponible. Autorisez son utilisation ou choisissez une image.', imageError:'Choisissez une image PNG, JPEG ou WebP lisible de 10 Mo maximum.',
    missing:'Aucun QR code trouvé. Essayez une image plus nette ou recadrez-la.', busy:'Lecture de l’image…', live:'Recherche du QR code…', failed:'Sélectionnez et copiez le résultat manuellement.'
  },
  es: {
    image:'Elegir imagen', camera:'Activar cámara', stop:'Detener cámara', result:'Resultado', open:'Abrir enlace', copy:'Copiar', copied:'Copiado', clear:'Borrar',
    local:'Las imágenes y el vídeo permanecen en tu dispositivo. Los enlaces nunca se abren automáticamente.',
    help:'Incluye todo el código QR y su borde blanco. Si la captura contiene varios códigos, recórtala para dejar solo uno.',
    cameraError:'Cámara no disponible. Permite el acceso o elige una imagen.', imageError:'Elige una imagen PNG, JPEG o WebP válida de hasta 10 MB.',
    missing:'No se encontró un código QR. Prueba una imagen más clara o recórtala.', busy:'Leyendo imagen…', live:'Buscando código QR…', failed:'Selecciona y copia el resultado manualmente.'
  }
};

export function QRScanner({lang}: {lang: Language}) {
  const t = copy[lang];
  const meta = SEO_METADATA.scanner[lang];
  const video = useRef<HTMLVideoElement>(null);
  const stream = useRef<MediaStream | null>(null);
  const timer = useRef<number | undefined>(undefined);
  const session = useRef(0);
  const [mode,setMode] = useState<'idle'|'image'|'camera'>('idle');
  const [result,setResult] = useState('');
  const [status,setStatus] = useState<'cameraError'|'imageError'|'missing'|'failed'|'copied'|null>(null);
  const link = webDestination(result);

  const release = useCallback(() => {
    session.current++;
    window.clearTimeout(timer.current);
    stream.current?.getTracks().forEach(track => track.stop());
    stream.current = null;
    if (video.current) video.current.srcObject = null;
  }, []);
  const reset = useCallback(() => {
    release();
    setMode('idle');
    setStatus(null);
    setResult('');
  }, [release]);

  useEffect(() => {
    const hide = () => { if (document.hidden && mode === 'camera') reset(); };
    const leave = () => reset();
    document.addEventListener('visibilitychange',hide);
    window.addEventListener('pagehide',leave);
    return () => {
      document.removeEventListener('visibilitychange',hide);
      window.removeEventListener('pagehide',leave);
    };
  }, [mode,reset]);
  useEffect(() => release,[release]);

  async function scanImage(file: File) {
    reset();
    if (!['image/png','image/jpeg','image/webp'].includes(file.type) || file.size > 10*1024*1024) {
      setStatus('imageError');
      return;
    }
    const id = session.current;
    setMode('image');
    const url = URL.createObjectURL(file);
    try {
      const img = new Image();
      img.src = url;
      await img.decode();
      if (session.current !== id) return;
      const canvas = document.createElement('canvas');
      const text = readFrame(canvas,img,img.naturalWidth,img.naturalHeight,1800);
      if (text) setResult(text);
      else setStatus('missing');
    } catch {
      if (session.current === id) setStatus('imageError');
    } finally {
      URL.revokeObjectURL(url);
      if (session.current === id) setMode('idle');
    }
  }

  async function start() {
    reset();
    setMode('camera');
    const id = session.current;
    const fail = () => {
      if (session.current !== id) return;
      reset();
      setStatus('cameraError');
    };
    try {
      const device = await navigator.mediaDevices.getUserMedia({audio:false,video:{facingMode:{ideal:'environment'}}});
      const view = video.current;
      if (session.current !== id || !view || document.hidden) {
        device.getTracks().forEach(track => track.stop());
        if (session.current === id) reset();
        return;
      }
      stream.current = device;
      device.getVideoTracks()[0]?.addEventListener('ended',fail,{once:true});
      view.srcObject = device;
      await view.play();
      const canvas = document.createElement('canvas');
      const scan = () => {
        if (session.current !== id) return;
        try {
          const text = view.readyState >= 2 && readFrame(canvas,view,view.videoWidth,view.videoHeight,800);
          if (text) {
            reset();
            setResult(text);
          } else timer.current = window.setTimeout(scan,220);
        } catch { fail(); }
      };
      scan();
    } catch { fail(); }
  }

  async function copyResult() {
    const id = session.current;
    try {
      await navigator.clipboard.writeText(result);
      if (id === session.current) setStatus('copied');
    } catch { if (id === session.current) setStatus('failed'); }
  }

  const action = 'inline-flex min-h-12 items-center justify-center rounded-xl px-5 py-3 font-bold focus-within:ring-4 focus-within:ring-indigo-300';
  return (
    <article className="mx-auto max-w-3xl px-4 py-10 sm:py-16">
      <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">{meta.h1}</h1>
      <p className="mt-4 leading-7 text-slate-600">{meta.description}</p>
      <section className="mt-7 space-y-5 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
        <video ref={video} hidden={mode !== 'camera'} muted playsInline aria-label={t.camera}
          className="max-h-96 w-full rounded-2xl bg-slate-950 object-contain" />
        <div className="flex flex-col gap-3 sm:flex-row">
          <label className={action + ' relative flex-1 cursor-pointer overflow-hidden bg-indigo-700 text-white hover:bg-indigo-800'}>
            {t.image}
            <input type="file" accept="image/jpeg,image/png,image/webp" className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
              onChange={event => {
                const file = event.target.files?.[0];
                event.target.value = '';
                if (file) void scanImage(file);
              }} />
          </label>
          <button type="button" onClick={mode === 'camera' ? reset : start} className={action + ' flex-1 border border-indigo-200 text-indigo-800 hover:bg-indigo-50'}>
            {mode === 'camera' ? t.stop : t.camera}
          </button>
        </div>
        <p dir="ltr" className="text-center text-xs font-medium text-slate-600">PNG · JPEG · WebP · 10 MB</p>
        <p role="status" className="text-sm font-medium text-slate-700 empty:hidden">{status ? t[status] : mode === 'camera' ? t.live : mode === 'image' ? t.busy : ''}</p>
        {result && <div aria-live="polite" className="space-y-3 rounded-2xl bg-slate-50 p-4">
          <h2 className="font-bold text-slate-900">{t.result}</h2>
          {link && <p dir="ltr" className="break-all font-bold text-indigo-800">{link.host}</p>}
          <pre dir="auto" className="max-h-64 overflow-auto whitespace-pre-wrap break-all text-sm text-slate-800">{result}</pre>
          <div className="flex flex-wrap items-center gap-2">
            {link && <a className={action + ' bg-indigo-700 text-white'} href={link.href} target="_blank" rel="noopener noreferrer">{t.open}</a>}
            <button type="button" className={action + ' border border-slate-300 bg-white'} onClick={copyResult}>{t.copy}</button>
            <button type="button" className={action + ' text-slate-700'} onClick={reset}>{t.clear}</button>
          </div>
        </div>}
        <p className="border-t border-slate-100 pt-4 text-sm text-slate-600">{t.local}</p>
      </section>
      <p className="mt-6 leading-7 text-slate-600">{t.help}</p>
      {lang === 'en' && (
        <nav aria-label="Correct a QR code" className="mt-6 space-y-3 text-sm leading-relaxed text-slate-700">
          <h2 className="text-lg font-bold text-slate-900">What if the scan shows the wrong details?</h2>
          <p>For a code you made, choose the matching tool and enter the corrected details. Replace the old image wherever you used it.</p>
          <ul className="grid gap-3 sm:grid-cols-2 [&_a]:font-semibold [&_a]:text-indigo-700 [&_a]:underline">
            <li>Wrong web address? <a href="/tools/url">Create a QR code from the correct URL</a>.</li>
            <li>Wrong network in <code>WIFI:</code>? <a href="/tools/wifi">Recreate the guest Wi-Fi QR code</a>.</li>
            <li>Old number in a <code>wa.me</code> link? <a href="/tools/whatsapp">Make a new WhatsApp QR code</a>.</li>
            <li>Outdated <code>BEGIN:VCARD</code> details? <a href="/tools/business-vcard">Recreate your business card QR code</a>.</li>
          </ul>
        </nav>
      )}
      <GuideLink lang={lang} tool="scanner" />
    </article>
  );
}
