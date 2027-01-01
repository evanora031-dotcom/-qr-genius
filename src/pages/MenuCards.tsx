import {GuideLink} from '../components/GuideLink';
import React, {useEffect, useRef, useState} from 'react';
import type { Language } from '../types';
import {SEO_METADATA} from '../utils/seo';
import {drawMenu,menuURL,menuPDF} from '../utils/menuCard';

const labels={
  en:{
    restaurant:'Restaurant', hotel:'Hotel', menu:'Our menu', service:'Room service', name:'Restaurant or hotel name',
    url:'Public menu link', location:'Table or room (optional)', caption:'Scan to view the menu', action:'Message below the QR code',
    color:'Card color', logo:'Add logo', remove:'Remove logo', single:'One card', sheet:'4 cards on A4', preview:'Card preview',
    note:'Use an existing web page or public PDF. The QR code stores the link directly. To update prices without reprinting, keep the same URL.',
    check:'Open the menu on a phone without signing in. Print at actual size and test one card first.',
    invalid:'Enter a valid public web link of up to 1,200 characters.', file:'Choose a readable PNG or JPEG under 2 MB.', long:'Shorten the long text before printing.', fail:'Could not create the card. Try a shorter link.', room:'Guest request cards', offline:'Your design is created in this browser.'
  },
  ar:{
    restaurant:'مطعم',hotel:'فندق',menu:'قائمة الطعام',service:'خدمة الغرف',name:'اسم المطعم أو الفندق',
    url:'رابط قائمة الطعام العام',location:'الطاولة أو الغرفة (اختياري)',caption:'امسح الرمز لعرض القائمة',action:'العبارة أسفل الرمز',
    color:'لون البطاقة',logo:'إضافة شعار',remove:'إزالة الشعار',single:'بطاقة واحدة',sheet:'4 بطاقات على A4',preview:'معاينة البطاقة',
    note:'استخدم رابط صفحة أو ملف PDF متاح للجميع. يخزّن الرمز الرابط مباشرةً. لتحديث الأسعار دون إعادة الطباعة، احتفظ بالرابط نفسه.',
    check:'افتح القائمة على هاتف دون تسجيل الدخول. اطبع بالحجم الفعلي وجرّب مسح بطاقة واحدة أولًا.',
    invalid:'أدخل رابط ويب صالحًا لا يتجاوز 1200 حرف.',file:'اختر صورة PNG أو JPEG سليمة بحجم لا يتجاوز 2 ميغابايت.',long:'اختصر النص الطويل قبل الطباعة.',fail:'تعذّر إنشاء البطاقة. جرّب رابطًا أقصر.',room:'بطاقات طلبات النزلاء',offline:'يُنشأ التصميم داخل متصفحك.'
  },
  fr:{
    restaurant:'Restaurant',hotel:'Hôtel',menu:'Notre menu',service:'Service en chambre',name:'Nom du restaurant ou de l’hôtel',
    url:'Lien public du menu',location:'Table ou chambre (facultatif)',caption:'Scannez pour voir le menu',action:'Message sous le QR code',
    color:'Couleur de la carte',logo:'Ajouter un logo',remove:'Retirer le logo',single:'Une carte',sheet:'4 cartes sur A4',preview:'Aperçu de la carte',
    note:'Utilisez une page ou un PDF public. Le code contient le lien direct. Gardez la même URL pour modifier vos prix sans réimprimer.',
    check:'Ouvrez le menu sur un téléphone sans connexion à un compte. Imprimez à taille réelle et testez un exemplaire.',
    invalid:'Saisissez un lien valide de 1 200 caractères maximum.',file:'Choisissez un PNG ou JPEG lisible de 2 Mo maximum.',long:'Raccourcissez le texte avant impression.',fail:'Création impossible. Essayez un lien plus court.',room:'Cartes de demandes des clients',offline:'La carte est créée dans votre navigateur.'
  },
  es:{
    restaurant:'Restaurante',hotel:'Hotel',menu:'Nuestro menú',service:'Servicio de habitaciones',name:'Nombre del restaurante u hotel',
    url:'Enlace público del menú',location:'Mesa o habitación (opcional)',caption:'Escanea para ver el menú',action:'Mensaje bajo el código QR',
    color:'Color de la tarjeta',logo:'Añadir logo',remove:'Quitar logo',single:'Una tarjeta',sheet:'4 tarjetas en A4',preview:'Vista previa',
    note:'Usa una página o PDF público. El código contiene el enlace directo. Mantén la misma URL para actualizar los precios sin volver a imprimir.',
    check:'Abre el menú en un móvil sin iniciar sesión. Imprime a tamaño real y prueba una tarjeta primero.',
    invalid:'Introduce un enlace válido de hasta 1200 caracteres.',file:'Elige un PNG o JPEG válido de hasta 2 MB.',long:'Acorta el texto antes de imprimir.',fail:'No se pudo crear la tarjeta. Prueba un enlace más corto.',room:'Tarjetas de solicitudes de huéspedes',offline:'La tarjeta se crea en tu navegador.'
  }
};

function save(blob:Blob,filename:string) {
  const a=document.createElement('a');
  a.href=URL.createObjectURL(blob);
  a.download=filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(()=>URL.revokeObjectURL(a.href),30000);
}

export function MenuCards({lang}:{lang:Language}) {
  const t=labels[lang], meta=SEO_METADATA.menu[lang];
  const [hotel,setHotel]=useState(false);
  const [name,setName]=useState('');
  const [raw,setRaw]=useState('');
  const [caption,setCaption]=useState<string|null>(null);
  const [location,setLocation]=useState('');
  const [color,setColor]=useState('#143f35');
  const [logo,setLogo]=useState<HTMLImageElement|null>(null);
  const [busy,setBusy]=useState(false);
  const [error,setError]=useState<'file'|'fail'|null>(null);
  const [state,setState]=useState<'ready'|'long'|'fail'|'waiting'>('waiting');
  const canvas=useRef<HTMLCanvasElement>(null);
  const url=menuURL(raw);
  const path=lang==='en'?'':'/'+lang;

  useEffect(()=>{
    setState('waiting');
    const timer=setTimeout(()=>{
      if(!canvas.current) return;
      try {
        const long=drawMenu(canvas.current,{
          name:name.trim() || (hotel?t.hotel:t.restaurant),url,color,logo,hotel,
          location:location.trim(),title:hotel?t.service:t.menu,caption:caption??t.caption
        });
        setState(long?'long':'ready');
      } catch { setState('fail'); }
    },100);
    return ()=>clearTimeout(timer);
  },[hotel,name,url,caption,location,color,logo,t]);

  async function upload(file:File) {
    setError(null);
    if(!['image/png','image/jpeg'].includes(file.type)||file.size>2*1024*1024) return setError('file');
    setBusy(true);
    const src=URL.createObjectURL(file);
    try {
      const img=new Image();
      img.src=src;
      await img.decode();
      if(!img.width||img.width*img.height>16000000) throw Error();
      setLogo(img);
    } catch {setError('file');}
    finally {URL.revokeObjectURL(src);setBusy(false);}
  }

  const ready=Boolean(url && name.trim() && state==='ready' && !busy);
  async function download(mode:'png'|'single'|'sheet') {
    const card=canvas.current;
    if(!ready||!card) return;
    setBusy(true);
    setError(null);
    try {
      if(mode==='png') {
        const blob=await new Promise<Blob|null>(resolve=>card.toBlob(resolve,'image/png'));
        if(!blob) throw Error();
        save(blob,'menu.png');
      } else {
        save(await menuPDF(card.toDataURL(),mode==='sheet'),mode==='sheet'?'menu-a4.pdf':'menu.pdf');
      }
    } catch { setError('fail'); }
    finally {setBusy(false);}
  }

  const input='mt-1 block w-full rounded-xl border border-slate-300 bg-white px-3 py-3 text-base font-normal text-slate-900 focus:ring-2 focus:ring-indigo-500';
  const button='inline-flex min-h-11 items-center justify-center rounded-xl border border-slate-200 px-3 py-2 text-sm font-semibold disabled:opacity-50';
  return <article className="mx-auto max-w-5xl px-4 py-10 sm:py-14 text-slate-900">
    <h1 className="text-3xl font-extrabold tracking-tight sm:text-5xl">{meta.h1}</h1>
    <p className="mt-4 max-w-3xl leading-7 text-slate-600">{meta.description}</p>
    <div className="mt-7 grid items-start gap-6 md:grid-cols-2">
      <fieldset disabled={busy} className="min-w-0 space-y-4 rounded-3xl border border-slate-200 bg-white p-5 text-sm font-semibold shadow-sm">
        <div className="grid grid-cols-2 gap-2">
          {[false,true].map(value=><button type="button" key={String(value)} aria-pressed={hotel===value}
            className={button+(hotel===value?' bg-indigo-700 text-white':' bg-white')} onClick={()=>setHotel(value)}>{value?t.hotel:t.restaurant}</button>)}
        </div>
        <label className="block">{t.name} *
          <input required dir="auto" className={input} value={name} maxLength={64} onChange={e=>setName(e.target.value)} placeholder={hotel?'Atlas Hotel':'Café Atlas'}/>
        </label>
        <label className="block">{t.url} *
          <input required className={input} dir="ltr" inputMode="url" autoCapitalize="none" spellCheck={false} placeholder="https://example.com/menu" value={raw} onChange={e=>setRaw(e.target.value)} aria-invalid={!!raw&&!url}/>
        </label>
        {raw&&!url && <p role="alert" className="text-rose-700">{t.invalid}</p>}
        <p className="text-sm font-normal leading-6 text-slate-600">{t.note}</p>
        <label className="block">{t.location}
          <input dir="auto" className={input} value={location} maxLength={48} onChange={e=>setLocation(e.target.value)}/>
        </label>
        <label className="block">{t.action}
          <input dir="auto" className={input} value={caption??t.caption} maxLength={64} onChange={e=>setCaption(e.target.value)}/>
        </label>
        <div className="flex flex-wrap items-center gap-2">
          <span className="w-full">{t.color}</span>
          {['#143f35','#853828','#182843','#fff3dc','#35244d'].map(hex=>
            <button type="button" key={hex} aria-label={t.color+' '+hex} aria-pressed={color===hex} onClick={()=>setColor(hex)}
              className={'size-11 rounded-full border border-black/10 '+(color===hex?'ring-2 ring-indigo-600 ring-offset-2':'')} style={{backgroundColor:hex}}/>)}
          <input type="color" aria-label={t.color} className="size-11 cursor-pointer bg-white" value={color} onChange={e=>setColor(e.target.value)}/>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <label className={button+' relative overflow-hidden focus-within:ring-2 focus-within:ring-indigo-600'}>{t.logo}
            <input type="file" accept="image/png,image/jpeg" className="absolute inset-0 h-full w-full cursor-pointer opacity-0" onChange={e=>{
              const file=e.target.files?.[0];e.target.value='';if(file)void upload(file);
            }}/>
          </label>
          {logo&&<button type="button" className={button} onClick={()=>{setLogo(null);setError(null);}}>{t.remove}</button>}
          <bdi className="font-normal text-slate-600">PNG / JPEG · 2 MB</bdi>
        </div>
        {error==='file'&&<p role="alert" className="text-rose-700">{t.file}</p>}
      </fieldset>
      <section className="min-w-0 space-y-4 rounded-3xl border border-slate-200 bg-slate-50 p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-bold">{t.preview}</h2><bdi className="text-sm text-slate-600">91 × 130 mm</bdi>
        </div>
        <canvas ref={canvas} width={1120} height={1600} aria-label={t.preview} className="mx-auto block h-auto w-full max-w-xs shadow-lg"/>
        {url&&<p dir="ltr" className="break-all text-center text-sm text-slate-700">{url}</p>}
        {(state==='long'||state==='fail'||error==='fail')&&<p role="alert" className="text-rose-700">{state==='long'?t.long:t.fail}</p>}
        <div className="grid grid-cols-2 gap-2">
          <button type="button" disabled={!ready} className={button+' col-span-2 bg-indigo-700 text-white'} onClick={()=>download('sheet')}>{t.sheet} · PDF</button>
          <button type="button" disabled={!ready} className={button+' bg-white'} onClick={()=>download('single')}>{t.single} · PDF</button>
          <button type="button" disabled={!ready} className={button+' bg-white'} onClick={()=>download('png')}>↓ PNG</button>
        </div>
        <p className="text-sm leading-6 text-slate-600">{t.offline} {t.check}</p>
      </section>
    </div>
    <nav className="mt-6 flex flex-wrap gap-5 text-sm font-semibold text-indigo-700 underline underline-offset-4">
      <a href={path+'/tools/qr-scanner'}>{SEO_METADATA.scanner[lang].h1}</a>
      <a href={path+'/tools/wifi'}>{SEO_METADATA.wifi[lang].h1}</a>
      <a href={path+'/tools/guest-connect'}>{t.room}</a>
    </nav>
      <GuideLink lang={lang} tool="menu" />
  </article>;
}
