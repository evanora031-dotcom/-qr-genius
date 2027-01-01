import React, { useState } from 'react';
import { Url3DIcon, Wifi3DIcon, Whatsapp3DIcon, VCard3DIcon } from './icons/Category3DIcon';
import { QrCode, Download } from 'lucide-react';
import type { Language } from '../types';
import { webLink } from '../utils/webLink';

const labels = {
  en: ['Website link', 'Generate QR code', 'Download PNG', 'Enter a valid website address.', 'Try a shorter link or retry.', 'Scan to check the destination before printing.'],
  ar: ['رابط الموقع', 'إنشاء رمز QR', 'تنزيل PNG', 'أدخل رابط موقع صالحًا.', 'جرّب رابطًا أقصر أو أعد المحاولة.', 'امسح الرمز للتحقق من الوجهة قبل الطباعة.'],
  fr: ['Lien du site', 'Créer le QR code', 'Télécharger le PNG', 'Saisissez une adresse web valide.', 'Réessayez avec un lien plus court.', 'Scannez le code pour vérifier le lien avant impression.'],
  es: ['Enlace del sitio', 'Crear código QR', 'Descargar PNG', 'Introduce una dirección web válida.', 'Prueba un enlace más corto o vuelve a intentarlo.', 'Escanea el código para comprobar el destino antes de imprimir.']
};

const fields = {
  en: ['Network name', 'Password', 'Phone with country code (+)', 'Message (optional)', 'First name', 'Last name', 'Phone', 'Email', 'Add a name and a phone number or email.', 'Include + and the country code.', 'Anyone with this code can read the password.', 'Check the details before printing.', 'Quick QR type'],
  ar: ['اسم الشبكة', 'كلمة المرور', 'رقم الهاتف مع مفتاح الدولة (+)', 'الرسالة (اختياري)', 'الاسم الأول', 'اسم العائلة', 'الهاتف', 'البريد الإلكتروني', 'أدخل اسمًا ورقم هاتف أو بريدًا إلكترونيًا.', 'أضف علامة + ومفتاح الدولة.', 'يمكن لأي شخص يملك الرمز قراءة كلمة المرور.', 'تحقق من البيانات قبل الطباعة.', 'نوع الرمز'],
  fr: ['Nom du réseau', 'Mot de passe', 'Téléphone avec indicatif (+)', 'Message (facultatif)', 'Prénom', 'Nom', 'Téléphone', 'E-mail', 'Indiquez un nom et un téléphone ou un e-mail.', 'Ajoutez + et l’indicatif du pays.', 'Toute personne ayant ce code peut lire le mot de passe.', 'Vérifiez les données avant impression.', 'Type de code QR'],
  es: ['Nombre de la red', 'Contraseña', 'Teléfono con prefijo (+)', 'Mensaje (opcional)', 'Nombre', 'Apellido', 'Teléfono', 'Correo electrónico', 'Escribe un nombre y un teléfono o correo.', 'Incluye + y el prefijo del país.', 'Cualquiera con este código puede leer la contraseña.', 'Comprueba los datos antes de imprimir.', 'Tipo de código QR']
};

const modes = [
  ['url', 'URL', Url3DIcon], ['wifi', 'Wi-Fi', Wifi3DIcon], ['whatsapp', 'WhatsApp', Whatsapp3DIcon], ['business', 'vCard', VCard3DIcon]
] as const;
type Mode = typeof modes[number][0];

export function QuickLinkQR({ lang }: { lang: Language }) {
  const [mode, setMode] = useState<Mode>('url');
  const [image, setImage] = useState('');
  const [destination, setDestination] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const copy = labels[lang];
  const f = fields[lang];
  const clear = () => { setImage(''); setDestination(''); setError(''); };

  async function generate(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    const data = new FormData(event.currentTarget);
    const get = (key: string) => String(data.get(key) ?? '');
    clear();
    setBusy(true);
    try {
      let value = '';
      if (mode === 'url') {
        value = webLink(get('link'));
        if (!value) return setError(copy[3]);
        setDestination(value);
      } else {
        const {formatWifi, formatWhatsapp, formatVCard} = await import('../utils/qrFormatter');
        if (mode === 'wifi') {
          value = formatWifi({ssid: get('ssid'), password: get('password'), encryption: 'WPA', hidden: false});
          if (!value) return setError(f[0] + ' · ' + f[1]);
        } else if (mode === 'whatsapp') {
          value = formatWhatsapp({phoneNumber: get('number'), countryCode: '', message: get('message')});
          if (!value) return setError(f[9]);
        } else {
          const firstName = get('first').trim(), lastName = get('last').trim();
          const phone = get('phone').trim(), email = get('email').trim();
          if ((!firstName && !lastName) || (!phone && !email)) return setError(f[8]);
          value = formatVCard({firstName, lastName, phone, email, company:'', jobTitle:'', workPhone:'', website:'', street:'', city:'', state:'', zip:'', country:'', notes:''});
        }
      }
      const {default: QRCode} = await import('qrcode');
      setImage(await QRCode.toDataURL(value, {width:1024, margin:4, errorCorrectionLevel:'M'}));
    } catch {
      setError(copy[4]);
    } finally {
      setBusy(false);
    }
  }

  const input = (name:string, label:string, type='text', placeholder='', required=false) => (
    <label className="block min-w-0 text-sm font-semibold text-slate-800">
      {label}
      <input id={'quick-' + name} name={name} type={type} required={required} readOnly={busy}
        dir={['link','phone','number','email'].includes(name) ? 'ltr' : 'auto'}
        inputMode={name === 'link' ? 'url' : undefined} autoComplete={type === 'password' ? 'new-password' : 'off'}
        autoCapitalize="none" spellCheck={false} placeholder={placeholder}
        className="mt-1.5 block w-full rounded-xl border border-slate-300 bg-white p-3 text-base font-normal text-slate-950 placeholder:text-slate-500 focus:border-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-200" />
    </label>
  );

  return (
    <div className="rounded-3xl border border-indigo-100 bg-white p-3 shadow-xl shadow-indigo-900/10 sm:p-6">
      <div role="group" aria-label={f[12]} className="grid grid-cols-4 gap-1 rounded-2xl bg-slate-50 p-1">
        {modes.map(([key, label, Icon]) => (
          <button key={key} type="button" disabled={busy} aria-pressed={mode === key}
            onClick={() => { if (mode !== key) { clear(); setMode(key); } }}
            className="group flex min-h-[76px] flex-col items-center justify-center gap-0.5 py-1.5 rounded-xl text-[11px] font-semibold text-slate-600 hover:bg-indigo-50 aria-pressed:bg-indigo-100 aria-pressed:text-indigo-800 aria-pressed:ring-1 aria-pressed:ring-indigo-300 min-[375px]:text-xs sm:text-sm">
            <span aria-hidden="true" className="pointer-events-none block motion-safe:transition-transform motion-safe:group-hover:scale-105">
              <Icon size={44} className="size-10 sm:size-11" />
            </span>
            {key === 'whatsapp' && lang === 'ar' ? 'واتساب' : label}
          </button>
        ))}
      </div>
      <form key={mode} onSubmit={generate} onInput={clear} className="mt-4 space-y-4" autoComplete="off">
        {mode === 'url' && input('link',copy[0],'text','https://example.com',true)}
        {mode === 'wifi' && <>
          {input('ssid',f[0],'text','',true)}
          {input('password',f[1] + ' (WPA/WPA2)','password','',true)}
          <p className="text-xs text-slate-600">{f[10]}</p>
        </>}
        {mode === 'whatsapp' && <>
          {input('number',f[2],'tel','+1 202 555 0123',true)}
          {input('message',f[3])}
        </>}
        {mode === 'business' && <>
          <div className="grid grid-cols-2 gap-3">{input('first',f[4])}{input('last',f[5])}</div>
          {input('phone',f[6],'tel')}
          {input('email',f[7],'email')}
        </>}
        {error && <p role="alert" className="text-sm text-rose-700">{error}</p>}
        <div aria-live="polite" className="empty:hidden">
          {image && <div className="space-y-2 text-center text-sm text-slate-700">
            <img width="192" height="192" className="mx-auto max-w-full h-auto" src={image} alt={'QR · ' + mode} />
            {destination && <p dir="ltr" className="break-all">{destination}</p>}
            <p>{mode === 'url' ? copy[5] : f[11]}</p>
          </div>}
        </div>
        {image ? (
          <a href={image} download="qr-genius.png" className="flex min-h-12 items-center justify-center gap-2 rounded-xl bg-indigo-600 p-3 font-bold text-white hover:bg-indigo-700"><Download className="size-5" />{copy[2]}</a>
        ) : (
          <button type="submit" disabled={busy} className="flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 p-3 font-bold text-white shadow-md shadow-indigo-200 hover:bg-indigo-700 disabled:opacity-60">
            <QrCode className="size-5" />{busy ? '…' : copy[1]}
          </button>
        )}
      </form>
    </div>
  );
}
