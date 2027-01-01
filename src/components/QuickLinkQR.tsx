import React, { useState } from 'react';
import { Url3DIcon, Wifi3DIcon, Whatsapp3DIcon, VCard3DIcon } from './icons/Category3DIcon';
import { QrCode, Download, Eye, EyeOff, Check, Pencil, RotateCcw, LoaderCircle } from 'lucide-react';
import type { Language, WifiData } from '../types';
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

const wifiLabels = {
  en: {security:'Security', open:'Open (no password)', hidden:'Hidden network', show:'Show password', hide:'Hide password', invalid:'Check the network name and password.'},
  ar: {security:'نوع الحماية', open:'مفتوحة (بدون كلمة مرور)', hidden:'شبكة مخفية', show:'إظهار كلمة المرور', hide:'إخفاء كلمة المرور', invalid:'تحقق من اسم الشبكة وكلمة المرور.'},
  fr: {security:'Sécurité', open:'Ouvert (sans mot de passe)', hidden:'Réseau masqué', show:'Afficher le mot de passe', hide:'Masquer le mot de passe', invalid:'Vérifiez le nom du réseau et le mot de passe.'},
  es: {security:'Seguridad', open:'Abierta (sin contraseña)', hidden:'Red oculta', show:'Mostrar contraseña', hide:'Ocultar contraseña', invalid:'Comprueba el nombre de la red y la contraseña.'}
};

const resultCopy = {
  en: {color:'QR color', colors:['Black','Indigo','Ocean blue','Emerald'], sample:'Example', ready:'Your QR code is ready', edit:'Edit', reset:'Start over', busy:'Creating…'},
  ar: {color:'لون الرمز', colors:['أسود','بنفسجي','أزرق','أخضر'], sample:'مثال', ready:'رمزك جاهز للتنزيل', edit:'تعديل', reset:'البدء من جديد', busy:'جارٍ الإنشاء…'},
  fr: {color:'Couleur', colors:['Noir','Indigo','Bleu','Vert'], sample:'Exemple', ready:'Votre QR code est prêt', edit:'Modifier', reset:'Recommencer', busy:'Création…'},
  es: {color:'Color del QR', colors:['Negro','Índigo','Azul','Verde'], sample:'Ejemplo', ready:'Tu código QR está listo', edit:'Editar', reset:'Empezar de nuevo', busy:'Creando…'}
};
const inks = ['#111827', '#4338ca', '#075985', '#065f46'];

// Drafts only live in this component. Keep the password in its own unmounted input.
const draftFields = {
  url: ['link'], wifi: ['ssid'], whatsapp: ['number', 'message'],
  business: ['first', 'last', 'phone', 'email']
} as const;
type DraftField = typeof draftFields[keyof typeof draftFields][number];

const modes = [
  ['url', 'URL', Url3DIcon], ['wifi', 'Wi-Fi', Wifi3DIcon], ['whatsapp', 'WhatsApp', Whatsapp3DIcon], ['business', 'vCard', VCard3DIcon]
] as const;
type Mode = typeof modes[number][0];

export function QuickLinkQR({ lang }: { lang: Language }) {
  const [mode, setMode] = useState<Mode>('url');
  const [draft, setDraft] = useState<Partial<Record<DraftField, string>>>({});
  const [hiddenNetwork, setHiddenNetwork] = useState(false);
  const [image, setImage] = useState('');
  const [destination, setDestination] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [security, setSecurity] = useState<WifiData['encryption']>('WPA');
  const [visible, setVisible] = useState(false);
  const [ink, setInk] = useState(inks[0]);
  const formRef = React.useRef<HTMLFormElement>(null);
  const resultRef = React.useRef<HTMLDivElement>(null);
  const ui = resultCopy[lang];

  React.useEffect(() => {
    if (!image) return;
    resultRef.current?.focus({preventScroll:true});
    resultRef.current?.scrollIntoView({block:'nearest'});
  }, [image]);

  const wifi = wifiLabels[lang];
  const copy = labels[lang];
  const f = fields[lang];
  const clear = () => { setImage(''); setDestination(''); setError(''); };

  function edit(reset: boolean) {
    clear();
    setVisible(false);
    if (reset) {
      formRef.current?.reset();
      setDraft(previous => {
        const next = {...previous};
        for (const key of draftFields[mode]) delete next[key];
        return next;
      });
      if (mode === 'wifi') {
        setSecurity('WPA');
        setHiddenNetwork(false);
      }
      setInk(inks[0]);
    }
    const first = formRef.current?.querySelector('input');
    first?.focus({preventScroll:true});
    first?.scrollIntoView({block:'center'});
  }

  async function generate(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy || image) return;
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
          value = formatWifi({ssid: get('ssid'), password: security === 'nopass' ? '' : get('password'), encryption: security, hidden: data.has('hidden')});
          if (!value) return setError(wifi.invalid);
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
      setVisible(false);
      setImage(await QRCode.toDataURL(value, {width:1024, margin:4, errorCorrectionLevel:'M', color:{dark:ink, light:'#ffffff'}}));
    } catch {
      setError(copy[4]);
    } finally {
      setBusy(false);
    }
  }

  const input = (name:DraftField, label:string, type='text', placeholder='', required=false) => (
    <label className="block min-w-0 text-sm font-semibold text-slate-800">
      {label}
      <input id={'quick-' + name} name={name} type={type} required={required} readOnly={busy}
        value={draft[name] ?? ''} onChange={event => {
          const value = event.currentTarget.value;
          setDraft(previous => ({...previous, [name]: value}));
        }}
        dir={['link','phone','number','email'].includes(name) ? 'ltr' : 'auto'}
        inputMode={name === 'link' ? 'url' : undefined} autoComplete={type === 'password' ? 'new-password' : 'off'}
        autoCapitalize="none" spellCheck={false} placeholder={placeholder}
        className="mt-1.5 block w-full rounded-xl border border-slate-300 bg-white p-3 text-base font-normal text-slate-950 placeholder:text-slate-500 focus:border-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-200" />
    </label>
  );

  return (
    <form ref={formRef} key={mode} onSubmit={generate} onInput={clear} autoComplete="off"
      className="grid min-w-0 gap-0 rounded-[26px] border border-indigo-100 bg-white p-3 shadow-[0_14px_48px_-18px_rgba(49,46,129,0.28)] sm:p-5 lg:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)] lg:gap-6">
      <div className="min-w-0 lg:p-2">
      <div role="group" aria-label={f[12]} className="grid grid-cols-4 gap-1 rounded-2xl bg-slate-50 p-1">
        {modes.map(([key, label, Icon]) => (
          <button key={key} type="button" disabled={busy} aria-pressed={mode === key}
            onClick={() => { if (mode !== key) { clear(); setVisible(false); setMode(key); } }}
            className="group flex min-h-[76px] flex-col items-center justify-center gap-0.5 py-1.5 rounded-xl text-[11px] font-semibold text-slate-600 hover:bg-indigo-50 aria-pressed:bg-indigo-50 aria-pressed:text-indigo-800 aria-pressed:ring-1 aria-pressed:ring-indigo-400 aria-pressed:shadow-sm min-[375px]:text-xs sm:text-sm">
            <span aria-hidden="true" className="pointer-events-none block motion-safe:transition-transform motion-safe:group-hover:scale-105">
              <Icon size={44} className={key === 'whatsapp' ? 'size-10 scale-110 sm:size-11' : key === 'business' ? 'size-10 scale-x-110 sm:size-11' : 'size-10 sm:size-11'} />
            </span>
            {key === 'whatsapp' && lang === 'ar' ? 'واتساب' : label}
          </button>
        ))}
      </div>
      <div className="mt-4 space-y-3">
        {mode === 'url' && input('link',copy[0],'text','https://example.com',true)}
        {mode === 'wifi' && <>
          {input('ssid',f[0],'text','',true)}
          <label className="block text-sm font-semibold text-slate-800">
            {wifi.security}
            <select id="quick-security" disabled={busy} value={security}
              onChange={e => { clear(); setVisible(false); setSecurity(e.target.value as WifiData['encryption']); }}
              className="mt-1.5 block min-h-12 w-full rounded-xl border border-slate-300 bg-white px-3 text-base font-normal focus:ring-2 focus:ring-indigo-300">
              <option value="WPA">WPA/WPA2</option>
              <option value="WEP">WEP</option>
              <option value="nopass">{wifi.open}</option>
            </select>
          </label>
          {security !== 'nopass' && <div>
            <label htmlFor="quick-password" className="block text-sm font-semibold text-slate-800">{f[1]}</label>
            <div className="relative mt-1.5">
              <input id="quick-password" name="password" type={visible ? 'text' : 'password'} required readOnly={busy}
                autoComplete="new-password" autoCapitalize="none" spellCheck={false} dir="auto" aria-describedby="quick-wifi-note"
                className={`block w-full rounded-xl border border-slate-300 bg-white py-3 text-base text-slate-950 focus:ring-2 focus:ring-indigo-300 ${lang === 'ar' ? 'pr-3 pl-12' : 'pl-3 pr-12'}`} />
              <button type="button" aria-label={visible ? wifi.hide : wifi.show} aria-controls="quick-password"
                className="absolute inset-y-0 end-0 flex w-12 items-center justify-center rounded-xl text-indigo-700 hover:bg-indigo-50 focus-visible:ring-2 focus-visible:ring-indigo-500"
                onClick={() => setVisible(v => !v)}>
                {visible ? <EyeOff aria-hidden="true" size={21} /> : <Eye aria-hidden="true" size={21} />}
              </button>
            </div>
            <p id="quick-wifi-note" className="mt-2 text-xs text-slate-600">{f[10]}</p>
          </div>}
          <label className="flex min-h-11 cursor-pointer items-center gap-2 text-sm font-medium text-slate-800">
            <input type="checkbox" name="hidden" disabled={busy} checked={hiddenNetwork}
              onChange={event => { clear(); setHiddenNetwork(event.currentTarget.checked); }} className="size-5 accent-indigo-600" />
            {wifi.hidden}
          </label>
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
        <div role="group" aria-label={ui.color} className="flex flex-wrap items-center justify-between gap-x-1">
          <span className="text-sm font-semibold text-slate-800">{ui.color}</span>
          <div className="flex">
            {inks.map((hex,i) => (
              <button key={hex} type="button" disabled={busy} aria-label={ui.colors[i]} title={ui.colors[i]}
                aria-pressed={ink === hex} onClick={() => { if (hex !== ink) { clear(); setInk(hex); } }}
                className="grid size-10 place-items-center rounded-full sm:size-11">
                <span style={{backgroundColor:hex}} className={`grid size-7 place-items-center rounded-full text-white ${ink === hex ? 'ring-2 ring-indigo-400 ring-offset-2' : ''}`}>
                  {ink === hex && <Check size={16} aria-hidden="true" />}
                </span>
              </button>
            ))}
          </div>
        </div>
        {error && <p role="alert" className="text-sm text-rose-700">{error}</p>}
        {!image && <button type="submit" disabled={busy} className="flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 p-3 font-bold text-white shadow-md shadow-indigo-200 hover:brightness-95 disabled:opacity-70">
          {busy ? <LoaderCircle className="size-5 motion-safe:animate-spin" /> : <QrCode className="size-5" />}
          {busy ? ui.busy : copy[1]}
        </button>}
        </div>
      </div>
      <div ref={resultRef} tabIndex={-1} aria-live="polite"
        className={`min-w-0 scroll-mt-20 flex-col items-center justify-center rounded-2xl border border-indigo-100/80 bg-gradient-to-br from-indigo-50 via-slate-50 to-violet-100/70 p-4 text-center outline-none ${image ? 'mt-3 flex lg:mt-0' : 'hidden lg:flex'}`}>
        {image ? <>
          <p className="flex items-center justify-center gap-2 text-sm font-bold text-emerald-800"><Check size={17} />{ui.ready}</p>
          <img width="176" height="176" className="my-2 h-auto max-w-full rounded-xl shadow-sm" src={image} alt={'QR · ' + mode} />
          {destination && <p dir="ltr" tabIndex={0} className="max-h-24 w-full overflow-y-auto rounded-lg bg-white/80 px-2 py-1.5 text-start text-xs leading-5 text-slate-800 [overflow-wrap:anywhere] focus-visible:ring-2 focus-visible:ring-indigo-500" title={destination}>{destination}</p>}
          <p className="my-2 text-xs leading-5 text-slate-600">{mode === 'url' ? copy[5] : f[11]}</p>
          <a href={image} download="qr-genius.png" className="flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-2 font-bold text-white hover:bg-indigo-700">
            <Download className="size-5" />{copy[2]}
          </a>
          <div className="mt-1 flex w-full flex-wrap items-center justify-center gap-x-4 text-xs font-semibold text-indigo-800">
            <button type="button" onClick={() => edit(false)} className="flex min-h-11 items-center gap-1"><Pencil size={14} />{ui.edit}</button>
            <button type="button" onClick={() => edit(true)} className="flex min-h-11 items-center gap-1"><RotateCcw size={14} />{ui.reset}</button>
          </div>
        </> : <>
          <div className="relative my-5">
            <div className="absolute inset-0 -rotate-12 rounded-2xl bg-indigo-200" />
            <div className="absolute inset-0 rotate-6 rounded-2xl bg-violet-300" />
            {/* Static example encodes only https://getqrgenius.com/ */}
            <svg aria-hidden="true" viewBox="0 0 33 33" shapeRendering="crispEdges" className="relative size-[165px] rounded-2xl bg-white shadow-lg">
              <path stroke={ink} d="M4 4.5h7m1 0h2m1 0h1m1 0h1m4 0h7M4 5.5h1m5 0h1m1 0h1m1 0h2m1 0h1m2 0h1m1 0h1m5 0h1M4 6.5h1m1 0h3m1 0h1m1 0h1m1 0h1m2 0h4m1 0h1m1 0h3m1 0h1M4 7.5h1m1 0h3m1 0h1m4 0h3m1 0h2m1 0h1m1 0h3m1 0h1M4 8.5h1m1 0h3m1 0h1m1 0h1m2 0h2m3 0h1m1 0h1m1 0h3m1 0h1M4 9.5h1m5 0h1m3 0h1m2 0h1m2 0h1m1 0h1m5 0h1M4 10.5h7m1 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h7M15 11.5h3m1 0h2M4 12.5h1m2 0h9m4 0h2m2 0h1m1 0h3M4 13.5h1m3 0h2m4 0h1m2 0h3m3 0h5M4 14.5h3m1 0h4m3 0h1m1 0h1m1 0h2m1 0h2m1 0h1m2 0h1M4 15.5h3m2 0h1m2 0h1m1 0h1m1 0h1m5 0h2m1 0h4M5 16.5h1m1 0h1m2 0h1m1 0h2m1 0h1m3 0h2m1 0h2m4 0h1M4 17.5h4m8 0h6m2 0h1m2 0h1M4 18.5h2m1 0h1m1 0h6m4 0h1m1 0h2m1 0h5M4 19.5h1m1 0h1m1 0h2m1 0h2m1 0h1m1 0h1m2 0h1m2 0h2m1 0h2m1 0h1M4 20.5h1m2 0h1m2 0h1m1 0h1m1 0h4m1 0h6m1 0h2M12 21.5h1m2 0h1m1 0h1m2 0h1m3 0h1m1 0h2M4 22.5h7m1 0h1m1 0h1m1 0h1m3 0h1m1 0h1m1 0h1m3 0h1M4 23.5h1m5 0h1m1 0h1m1 0h2m1 0h1m1 0h2m3 0h1m3 0h1M4 24.5h1m1 0h3m1 0h1m1 0h5m1 0h7M4 25.5h1m1 0h3m1 0h1m1 0h1m1 0h1m1 0h3m2 0h2m4 0h2M4 26.5h1m1 0h3m1 0h1m2 0h1m1 0h1m3 0h1m4 0h5M4 27.5h1m5 0h1m7 0h2m1 0h4m1 0h3M4 28.5h7m1 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h1m2 0h1m2 0h1" />
            </svg>
          </div>
          <p className="mt-2 text-xs font-medium text-slate-600">{ui.sample} · <bdi>getqrgenius.com</bdi></p>
        </>}
      </div>
    </form>
  );
}
