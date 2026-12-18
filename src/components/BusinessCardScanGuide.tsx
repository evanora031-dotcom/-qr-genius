import React from 'react';
import type { Language } from '../types';

const copy = {
  en: {
    title: 'What happens when someone scans your business card?',
    scan: 'Point a second phone’s camera at this sample QR code and tap the contact prompt. Using this phone? Download the sample vCard below and open it in your contacts app.',
    check: 'Look for Alex Example, Example Studio and alex@example.com. Review the fields, then choose Save or Add contact if you want to keep the sample. The button name varies by phone.',
    print: 'Before printing your own cards, scan a proof at its final size and check that your phone and email appear in the correct fields.',
    article: 'Read the business card QR code guide',
    file: 'Download the sample contact (.vcf)', alt: 'Scannable QR code for the fictional contact Alex Example',
  },
  ar: {
    title: 'ماذا يرى من يمسح رمز بطاقة عملك؟',
    scan: 'وجّه كاميرا هاتف آخر نحو رمز المثال، ثم اضغط على إشعار جهة الاتصال. إذا كنت تقرأ من الهاتف نفسه، فنزّل ملف المثال أدناه وافتحه في تطبيق جهات الاتصال.',
    check: 'تحقّق من ظهور الاسم Alex Example والشركة Example Studio والبريد alex@example.com. راجع الحقول ثم اختر «حفظ» أو «إضافة جهة اتصال» إذا أردت الاحتفاظ بالمثال. يختلف اسم الزر حسب الهاتف.',
    print: 'قبل طباعة بطاقاتك، امسح نسخة تجريبية بحجمها النهائي وتأكد من ظهور رقم هاتفك وبريدك في الحقلين الصحيحين.',
    file: 'تنزيل جهة الاتصال التجريبية (.vcf)', alt: 'رمز قابل للمسح لجهة الاتصال الوهمية Alex Example',
  },
  fr: {
    title: 'Que voit-on en scannant votre carte de visite ?',
    scan: 'Scannez cet exemple avec un autre téléphone et touchez la notification de contact. Sur le même téléphone, téléchargez la vCard ci-dessous et ouvrez-la dans votre application de contacts.',
    check: 'Vérifiez le nom Alex Example, la société Example Studio et l’adresse alex@example.com. Pour garder le contact, choisissez « Enregistrer » ou « Ajouter un contact ». Le libellé dépend du téléphone.',
    print: 'Avant de lancer l’impression, scannez une épreuve à sa taille définitive et vérifiez les champs téléphone et e-mail.',
    file: 'Télécharger le contact de démonstration (.vcf)', alt: 'QR code à scanner pour le contact fictif Alex Example',
  },
  es: {
    title: '¿Qué ve quien escanea tu tarjeta de visita?',
    scan: 'Escanea este ejemplo con la cámara de otro móvil y toca el aviso de contacto. Si usas el mismo móvil, descarga la vCard de abajo y ábrela en tu aplicación de contactos.',
    check: 'Comprueba que aparecen Alex Example, Example Studio y alex@example.com. Para conservar el contacto, elige «Guardar» o «Añadir contacto». El nombre del botón depende del móvil.',
    print: 'Antes de imprimir tus tarjetas, escanea una prueba a tamaño real y comprueba que el teléfono y el correo estén en los campos correctos.',
    file: 'Descargar el contacto de ejemplo (.vcf)', alt: 'Código QR escaneable del contacto ficticio Alex Example',
  },
};

export function BusinessCardScanGuide({ lang }: { lang: Language }) {
  const t = copy[lang];
  return (
    <section aria-labelledby="business-card-scan" className="space-y-4 border-t border-slate-200 pt-8">
      <h2 id="business-card-scan" className="text-2xl font-bold text-slate-900">{t.title}</h2>
      <div className="flex flex-wrap items-start gap-5">
        <img src="/examples/alex-example.png" width={228} height={228} loading="lazy" alt={t.alt} />
        <div className="min-w-0 flex-1 basis-72 space-y-3 text-sm leading-relaxed text-slate-700">
          <p>{t.scan}</p>
          <a className="text-indigo-700 underline" href="/examples/alex-example.vcf" download>{t.file}</a>
          <p>{t.check}</p>
          <p>{t.print}</p>
          {lang === 'en' && <p><a className="font-medium text-indigo-700 underline underline-offset-2" href="/en/blog/how-to-make-business-card-qr-code">{t.article}</a></p>}
        </div>
      </div>
    </section>
  );
}
