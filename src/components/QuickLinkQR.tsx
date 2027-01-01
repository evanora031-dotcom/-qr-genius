import React, { useState } from 'react';
import type { Language } from '../types';
import { webLink } from '../utils/webLink';

const labels = {
  en: ['Website link', 'Generate QR code', 'Download PNG', 'Enter a valid website address.', 'Try a shorter link or retry.', 'Scan to check the destination before printing.'],
  ar: ['رابط الموقع', 'إنشاء رمز QR', 'تنزيل PNG', 'أدخل رابط موقع صالحًا.', 'جرّب رابطًا أقصر أو أعد المحاولة.', 'امسح الرمز للتحقق من الوجهة قبل الطباعة.'],
  fr: ['Lien du site', 'Créer le QR code', 'Télécharger le PNG', 'Saisissez une adresse web valide.', 'Réessayez avec un lien plus court.', 'Scannez le code pour vérifier le lien avant impression.'],
  es: ['Enlace del sitio', 'Crear código QR', 'Descargar PNG', 'Introduce una dirección web válida.', 'Prueba un enlace más corto o vuelve a intentarlo.', 'Escanea el código para comprobar el destino antes de imprimir.']
};

export function QuickLinkQR({ lang }: { lang: Language }) {
  const [value, setValue] = useState('');
  const [image, setImage] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(0);
  const copy = labels[lang];
  const link = webLink(value);

  async function generate(event: React.FormEvent) {
    event.preventDefault();
    if (busy) return;
    if (!link) return setError(3);
    setBusy(true);
    setError(0);
    try {
      const { default: QRCode } = await import('qrcode');
      setImage(await QRCode.toDataURL(link, { width: 1024, margin: 4, errorCorrectionLevel: 'M' }));
    } catch {
      setError(4);
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={generate} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xl space-y-4">
      <label htmlFor="quick-link" className="block text-sm font-bold text-slate-900">{copy[0]}</label>
      <input id="quick-link" dir="ltr" inputMode="url" autoCapitalize="none" spellCheck={false}
        placeholder="https://example.com" value={value} readOnly={busy} aria-invalid={error === 3}
        onChange={event => { setValue(event.target.value); setImage(''); setError(0); }}
        className="w-full p-3 border border-slate-300 rounded-xl text-base text-slate-900 focus:ring-2 focus:ring-indigo-500" />
      {error > 0 && <p role="alert" className="text-sm text-rose-700">{copy[error]}</p>}
      {image ? (
        <div className="space-y-3 text-center text-sm text-slate-700" aria-live="polite">
          <img width="208" height="208" className="mx-auto max-w-full h-auto" src={image} alt={'QR · ' + link} />
          <p dir="ltr" className="break-all">{link}</p>
          <p>{copy[5]}</p>
          <a href={image} download="qr-genius.png" className="block p-3 rounded-xl bg-indigo-600 text-white font-bold hover:bg-indigo-700">{copy[2]}</a>
        </div>
      ) : (
        <button type="submit" disabled={busy} className="w-full rounded-xl bg-indigo-600 hover:bg-indigo-700 p-3 font-bold text-white disabled:opacity-60">{busy ? '…' : copy[1]}</button>
      )}
    </form>
  );
}
