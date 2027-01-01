import { QuickActionIcon } from '../components/icons/QuickActionIcon';
import { QuickLinkQR } from '../components/QuickLinkQR';
import React from 'react';
import { 
  ArrowRight, 
  ShieldCheck,
  MessageSquare,
  Palette,
  ChevronRight,
  ImageDown,
  FileImage,
  Files
} from 'lucide-react';
import { Language, PageId, QRType } from '../types';
import { AdPlacement } from '../components/AdPlacement';
import { PricingSection } from '../components/PricingSection';
import { Category3DIcon } from '../components/icons/Category3DIcon';
import { homeFaqByLanguage } from '../content/homeFaq';

interface HomePageProps {
  lang: Language;
  onNavigate: (page: PageId, type?: QRType) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ lang, onNavigate }) => {
  const homeFaq = homeFaqByLanguage[lang];
  const featureCards: {type: QRType; titleKey: string}[] = [
    { type: 'url', titleKey: lang === 'ar' ? 'رابط موقع إلكتروني' : lang === 'fr' ? 'Lien de site web' : lang === 'es' ? 'Enlace de sitio web' : 'Website URL' },
    { type: 'wifi', titleKey: lang === 'ar' ? 'شبكة Wi-Fi' : 'Wi-Fi' },
    { type: 'whatsapp', titleKey: lang === 'ar' ? 'محادثة واتساب' : lang === 'fr' ? 'Discussion WhatsApp' : lang === 'es' ? 'Chat de WhatsApp' : 'WhatsApp Chat' },
    { type: 'vcard', titleKey: lang === 'ar' ? 'جهة اتصال vCard' : lang === 'fr' ? 'Contact vCard' : lang === 'es' ? 'Contacto vCard' : 'vCard Contact' },
  ];

  return (
    <div className="w-full overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative isolate bg-gradient-to-b from-indigo-50 via-white to-slate-50 px-3 pt-6 pb-8 sm:pt-10 sm:pb-10">
        <div aria-hidden="true" className="absolute inset-0 -z-10 opacity-40 [background-image:radial-gradient(#c7d2fe_1px,transparent_1px)] [background-size:20px_20px] [mask-image:linear-gradient(black,transparent)]" />
        <div className="mx-auto max-w-[940px] text-center">
          <h1 className="text-balance text-[1.65rem] font-extrabold leading-tight tracking-tight text-slate-950 sm:text-[2.65rem]">
            {{ en: 'Free QR Code Generator', ar: 'مولّد رموز QR مجاني', fr: 'Générateur de QR code gratuit', es: 'Generador de códigos QR gratis' }[lang]}
          </h1>
          <p className="mt-2 text-sm text-slate-600 sm:text-base">
            {{ en: 'Choose a type, enter your details and download a PNG.', ar: 'اختر النوع وأدخل البيانات ثم نزّل الرمز بصيغة PNG.', fr: 'Choisissez le type, saisissez les données et téléchargez le PNG.', es: 'Elige un tipo, introduce los datos y descarga el PNG.' }[lang]}
          </p>
          <div className="mx-auto mt-5 max-w-xl lg:max-w-none text-start sm:mt-7">
            <QuickLinkQR lang={lang} />
          </div>
          <p className="mt-4 flex items-center justify-center gap-1.5 text-xs font-medium text-slate-600 sm:text-sm">
            <ShieldCheck aria-hidden="true" className="size-4 shrink-0 text-emerald-700" />
            {{ en: 'Generated in your browser · No sign-up', ar: 'يُنشأ الرمز داخل متصفحك دون تسجيل', fr: 'Création dans votre navigateur · Sans inscription', es: 'Se genera en tu navegador · Sin registro' }[lang]}
          </p>
          <div className="mx-auto mt-3 grid max-w-xl grid-cols-2 gap-2 sm:gap-3">
            <a href={(lang === 'en' ? '' : '/' + lang) + '/tools/qr-scanner'}
              className="flex min-h-14 items-center justify-center gap-1.5 rounded-xl border border-indigo-100 bg-white shadow-sm transition-colors px-1 text-xs min-[360px]:text-sm font-semibold text-indigo-700 hover:bg-indigo-50">
              <QuickActionIcon type="scan" />
              {{ en: 'Scan QR', ar: 'مسح رمز QR', fr: 'Scanner un QR', es: 'Leer QR' }[lang]}
            </a>
            <a href={(lang === 'en' ? '' : '/' + lang) + '/tools/bulk-qr-generator'}
              className="flex min-h-14 items-center justify-center gap-1.5 rounded-xl border border-indigo-100 bg-white shadow-sm transition-colors px-1 text-xs min-[360px]:text-sm font-semibold text-indigo-700 hover:bg-indigo-50">
              <QuickActionIcon type="bulk" />
              {{ en: 'Bulk QR', ar: 'إنشاء بالجملة', fr: 'QR en lot', es: 'QR en lote' }[lang]}
            </a>
          </div>
        </div>
      </section>

      {/* Featured Tools Grid */}
      <section className="py-9 bg-white border-y border-slate-200/80">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between mb-3">
            <h2 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
              {{en:'Customize your QR code',ar:'خصّص تصميم رمزك',fr:'Personnalisez votre QR code',es:'Personaliza tu código QR'}[lang]}
            </h2>
            <a href={(lang === 'en' ? '' : '/' + lang) + '/generator'}
              className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-indigo-700 hover:underline">
              <Palette size={17} />
              {{ en:'All 12 formats in QR Studio', ar:'عرض الأنواع الـ12 في استوديو QR', fr:'Les 12 formats du studio QR', es:'Los 12 formatos de QR Studio' }[lang]}
              <ArrowRight size={16} className="rtl:rotate-180" />
            </a>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            {featureCards.map((card) => {
              return (
                <a
                  key={card.type}
                  href={`${lang === 'en' ? '' : `/${lang}`}/${card.type === 'url' ? 'tools/url' : card.type === 'wifi' ? 'tools/wifi' : card.type === 'whatsapp' ? 'tools/whatsapp' : 'tools/business-vcard'}`}
                  onClick={(event) => { event.preventDefault(); onNavigate(card.type === 'url' ? 'url' : card.type === 'wifi' ? 'wifi' : card.type === 'whatsapp' ? 'whatsapp' : 'business'); }}
                  className="group flex items-center gap-1 rounded-2xl border border-slate-200 bg-white p-2 transition hover:border-indigo-300 hover:shadow-md sm:gap-2 sm:p-4"
                >
                  <Category3DIcon type={card.type} size={36} animateHover={false} />
                  <h3 className="flex-1 text-xs font-semibold text-slate-800 group-hover:text-indigo-700 sm:text-sm">{card.titleKey}</h3>
                  <ChevronRight className="hidden size-4 shrink-0 text-indigo-600 rtl:rotate-180 sm:block" />
                </a>
              );
            })}
          </div>
          <div className="mt-6">
            <h3 className="text-base font-bold text-slate-900 mb-4">{({ en: 'PDF & image tools', ar: 'أدوات PDF والصور', fr: 'Outils PDF et images', es: 'Herramientas PDF e imágenes' } as Record<Language, string>)[lang]}</h3>
            <div className="grid grid-cols-2 gap-2 lg:grid-cols-4">
              {([
                { page: 'image-resizer', path: 'image-resizer', icon: ImageDown, label: { en: 'Resize images', ar: 'تغيير حجم الصور', fr: 'Redimensionner les images', es: 'Cambiar tamaño de imágenes' } },
                { page: 'image-compressor', path: 'image-compressor', icon: ImageDown, label: { en: 'Compress images', ar: 'ضغط الصور', fr: 'Compresser les images', es: 'Comprimir imágenes' } },
                { page: 'images-to-pdf', path: 'images-to-pdf', icon: FileImage, label: { en: 'Images to PDF', ar: 'الصور إلى PDF', fr: 'Images en PDF', es: 'Imágenes a PDF' } },
                { page: 'pdf-merge', path: 'merge-pdf', icon: Files, label: { en: 'Merge PDF', ar: 'دمج PDF', fr: 'Fusionner PDF', es: 'Unir PDF' } }
              ] as const).map((tool) => (
                <a key={tool.page} href={`${lang === 'en' ? '' : `/${lang}`}/tools/${tool.path}`}
                  onClick={(event) => { event.preventDefault(); onNavigate(tool.page); }}
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-2 py-3 text-xs sm:px-4 sm:text-sm font-semibold text-indigo-700 hover:bg-indigo-50 hover:border-indigo-300 transition-colors min-h-[44px]">
                  <tool.icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{tool.label[lang]}</span> <ArrowRight className="w-4 h-4 shrink-0 rtl:rotate-180" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        <div className="mt-4 text-center text-sm">
              <a
                href={`${lang === 'en' ? '' : '/' + lang}/tools/guest-connect`}
                className="inline-flex min-h-11 items-center gap-2 rounded-lg font-semibold text-indigo-700 underline underline-offset-4 hover:text-indigo-900 focus-visible:ring-2 focus-visible:ring-indigo-600"
              >
                <MessageSquare aria-hidden="true" className="h-4 w-4 shrink-0" />
                <span><bdi>Guest Connect</bdi> · {{ ar: 'بطاقات طلبات النزلاء', en: 'Guest request cards', fr: 'Cartes de demandes des clients', es: 'Tarjetas de solicitudes para huéspedes' }[lang]}</span>
              </a>
          </div>
        </div>
      </section>

      {/* Monetization Slot 1 */}
      <div className="max-w-6xl mx-auto px-4">
        <AdPlacement lang={lang} format="horizontal-leaderboard" />
      </div>

      {/* Real-world use cases with direct paths to the relevant tool */}
      <section className="py-10 bg-slate-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            {lang === 'ar' ? 'أين يمكن استخدام رموز QR؟' : lang === 'fr' ? 'Où utiliser les QR codes ?' : lang === 'es' ? '¿Dónde puedes usar códigos QR?' : 'Designed for Real-World Scenarios'}
          </h2>
          <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {([
              { title: lang === 'ar' ? 'قوائم المطاعم' : lang === 'fr' ? 'Menus de restaurant' : lang === 'es' ? 'Menús de restaurantes' : 'Restaurant menus', body: lang === 'ar' ? 'وجّه الزبائن إلى قائمة رقمية محدثة بدلاً من طباعة صفحات كثيرة.' : lang === 'fr' ? 'Dirigez les clients vers un menu numérique plutôt que d’imprimer de nombreuses pages.' : lang === 'es' ? 'Dirige a los clientes a un menú digital en lugar de imprimir muchas páginas.' : 'Send diners to a mobile menu instead of printing multiple menu pages.', path: '/tools/menu-qr-code', page: 'menu' as PageId },
              { title: lang === 'ar' ? 'شبكات ضيوف الفنادق' : lang === 'fr' ? 'Wi-Fi des hôtels' : lang === 'es' ? 'Wi-Fi para huéspedes' : 'Hotel guest Wi-Fi', body: lang === 'ar' ? 'سهّل اتصال النزلاء بشبكة ضيوف منفصلة دون كتابة كلمة المرور.' : lang === 'fr' ? 'Aidez les clients à rejoindre un réseau invité sans saisir le mot de passe.' : lang === 'es' ? 'Facilita que los huéspedes se conecten a una red separada sin escribir la contraseña.' : 'Help guests join a separate network without typing the password.', path: '/tools/wifi', page: 'wifi' as PageId },
              { title: lang === 'ar' ? 'بطاقات العمل' : lang === 'fr' ? 'Cartes de visite' : lang === 'es' ? 'Tarjetas de visita' : 'Business cards', body: lang === 'ar' ? 'اجمع الاسم والهاتف والبريد الإلكتروني في بطاقة اتصال يمكن حفظها.' : lang === 'fr' ? 'Réunissez nom, téléphone et e-mail dans une fiche contact à enregistrer.' : lang === 'es' ? 'Reúne nombre, teléfono y correo en una ficha de contacto que se puede guardar.' : 'Let people save your name, phone and email as a contact.', path: '/tools/business-vcard', page: 'business' as PageId },
              { title: lang === 'ar' ? 'دعم العملاء' : lang === 'fr' ? 'Service client' : lang === 'es' ? 'Atención al cliente' : 'Customer support', body: lang === 'ar' ? 'افتح محادثة واتساب مع رقم عملك ورسالة بداية اختيارية.' : lang === 'fr' ? 'Ouvrez une discussion WhatsApp avec votre numéro professionnel et un message facultatif.' : lang === 'es' ? 'Abre un chat de WhatsApp con tu número de empresa y un mensaje opcional.' : 'Open a WhatsApp chat with your business number and an optional starter message.', path: '/tools/whatsapp', page: 'whatsapp' as PageId },
              { title: lang === 'ar' ? 'الفعاليات والملصقات' : lang === 'fr' ? 'Événements et affiches' : lang === 'es' ? 'Eventos y carteles' : 'Events and posters', body: lang === 'ar' ? 'شارك برنامج الفعالية أو التسجيل أو خريطة المكان عبر رابط واحد.' : lang === 'fr' ? 'Partagez le programme, l’inscription ou le plan d’un événement avec un seul lien.' : lang === 'es' ? 'Comparte el programa, el registro o el mapa de un evento con un solo enlace.' : 'Share an event schedule, registration page or venue map with one link.', path: '/tools/url', page: 'url' as PageId },
              { title: lang === 'ar' ? 'طلبات غرف الإقامة' : lang === 'fr' ? 'Demandes en chambre' : lang === 'es' ? 'Solicitudes desde la habitación' : 'Room service requests', body: lang === 'ar' ? 'أنشئ بطاقات غرف متعددة اللغات لفتح طلب جاهز عبر واتساب.' : lang === 'fr' ? 'Créez des cartes multilingues pour envoyer une demande préremplie sur WhatsApp.' : lang === 'es' ? 'Crea tarjetas multilingües para abrir solicitudes preparadas en WhatsApp.' : 'Create multilingual room cards that open a prepared WhatsApp request.', path: '/tools/guest-connect', page: null }
            ] as Array<{ title: string; body: string; path: string; page: PageId | null }>).map((item) => {
              const href = `${lang === 'en' ? '' : `/${lang}`}${item.path}`;
              return <article key={item.title} className="rounded-2xl border border-slate-200 bg-white p-5">
                <h3 className="font-bold text-slate-900">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.body}</p>
                <a href={href} onClick={item.page ? (event) => { event.preventDefault(); onNavigate(item.page!); } : undefined} className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-indigo-700 underline underline-offset-2">
                  {lang === 'ar' ? 'افتح الأداة' : lang === 'fr' ? 'Ouvrir l’outil' : lang === 'es' ? 'Abrir herramienta' : 'Open tool'} <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </article>;
            })}
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-5xl px-4 py-6 sm:px-6 lg:px-8">
        <details className="border-b border-slate-200">
          <summary className="cursor-pointer py-4 font-semibold text-slate-900">
              {lang === 'ar' ? 'كيف يعمل QR GENIUS في 3 خطوات؟' : lang === 'fr' ? 'Comment fonctionne QR GENIUS en 3 étapes' : lang === 'es' ? 'Cómo funciona QR GENIUS en 3 pasos' : 'How QR GENIUS Works in 3 Steps'}
          </summary>
          <ol className="list-decimal space-y-2 ps-5 pb-4 text-sm leading-6 text-slate-600">
            <li>{{en:'Choose URL, Wi-Fi, WhatsApp or vCard.', ar:'اختر رابطًا أو شبكة Wi-Fi أو واتساب أو بطاقة اتصال.', fr:'Choisissez URL, Wi-Fi, WhatsApp ou vCard.', es:'Elige URL, Wi-Fi, WhatsApp o vCard.'}[lang]}</li>
            <li>{{en:'Enter your details, pick a color and generate the code.', ar:'أدخل البيانات واختر اللون ثم أنشئ الرمز.', fr:'Saisissez vos données, choisissez une couleur et créez le code.', es:'Introduce los datos, selecciona un color y genera el código.'}[lang]}</li>
            <li>{{en:'Download the PNG and scan it with your phone before printing.', ar:'نزّل صورة PNG وامسحها بهاتفك قبل الطباعة.', fr:'Téléchargez le PNG et scannez-le avant de l’imprimer.', es:'Descarga el PNG y escanéalo con el móvil antes de imprimir.'}[lang]}</li>
          </ol>
        </details>
        <details className="border-b border-slate-200">
          <summary className="cursor-pointer py-4 font-semibold text-slate-900">
            {{ en:'How do I add a logo or print my QR code?', ar:'كيف أضيف شعارًا أو أطبع رمزي؟', fr:'Comment ajouter un logo ou imprimer mon QR code ?', es:'¿Cómo añado un logotipo o imprimo mi código QR?' }[lang]}
          </summary>
          <p className="pb-4 text-sm leading-6 text-slate-600">
            {{ en:'Choose a format in QR Studio, enter your details and add your logo. Export SVG or PDF for printing and test a paper copy with your phone.', ar:'اختر النوع في استوديو QR، وأدخل البيانات وأضف شعارك. نزّل ملف SVG أو PDF للطباعة وجرّب مسح نسخة ورقية بهاتفك.', fr:'Choisissez un format dans le studio QR, saisissez vos données et ajoutez votre logo. Exportez en SVG ou PDF et testez une impression avec votre téléphone.', es:'Elige un formato en QR Studio, introduce tus datos y añade tu logotipo. Exporta en SVG o PDF y prueba una copia impresa con el móvil.' }[lang]}
            {' '}<a className="font-semibold text-indigo-700 underline" href={(lang === 'en' ? '' : '/' + lang) + '/generator'}>QR Studio</a>
          </p>
        </details>
        <details className="border-b border-slate-200">
          <summary className="cursor-pointer py-4 font-semibold text-slate-900">
              {lang === 'ar' ? 'ما الفرق بين رموز QR الثابتة والديناميكية؟' : lang === 'fr' ? 'Quelle différence entre un QR code statique et dynamique ?' : lang === 'es' ? '¿Qué diferencia hay entre un QR estático y uno dinámico?' : 'Static vs. dynamic QR codes'}
          </summary>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              {lang === 'ar' ? 'يعتمد الاختيار على ما إذا كنت تحتاج إلى تغيير الوجهة بعد الطباعة أو قياس عمليات المسح من خلال خدمة تحويل.' : lang === 'fr' ? 'Le choix dépend de votre besoin de modifier la destination après impression ou de mesurer les scans via un service de redirection.' : lang === 'es' ? 'La elección depende de si necesitas cambiar el destino después de imprimir o medir los escaneos mediante un servicio de redirección.' : 'The main difference is whether the destination can be changed after printing and whether scan activity is measured through a redirect service.'}
            </p>
          <div className="mt-7 grid grid-cols-1 md:grid-cols-2 gap-5">
            <article className="rounded-2xl border border-indigo-200 bg-white p-6">
              <h3 className="text-lg font-bold text-slate-900">
                {lang === 'ar' ? 'رمز QR ثابت' : lang === 'fr' ? 'QR code statique' : lang === 'es' ? 'Código QR estático' : 'Static QR code'}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {lang === 'ar' ? 'يحتوي الرمز على الرابط أو البيانات نفسها. لا يحتاج إلى خدمة تحويل، ولا يتوقف بسبب انتهاء اشتراك في منصة QR. لكن لا يمكنك تغيير المحتوى داخل الرمز بعد طباعته؛ إذا تغير الرابط أو كلمة المرور، أنشئ رمزاً جديداً.' : lang === 'fr' ? 'Le code contient directement le lien ou les données. Il ne dépend pas d’un service de redirection ni d’un abonnement QR. En revanche, son contenu ne peut pas être modifié après impression : si le lien ou le mot de passe change, créez un nouveau code.' : lang === 'es' ? 'El código contiene directamente el enlace o los datos. No depende de un servicio de redirección ni de una suscripción QR. Sin embargo, no puedes cambiar su contenido después de imprimirlo; si cambia el enlace o la contraseña, crea un código nuevo.' : 'The code contains the link or information itself. It does not rely on a redirect service or a QR subscription. Its encoded content cannot be edited after printing, so create a replacement if the link or password changes.'}
              </p>
              <p className="mt-3 text-xs font-semibold text-indigo-700">
                {lang === 'ar' ? 'هذا هو النوع الذي تنشئه أدوات QR GENIUS.' : lang === 'fr' ? 'C’est le format créé par les outils QR GENIUS.' : lang === 'es' ? 'Este es el formato que crean las herramientas de QR GENIUS.' : 'This is the type QR GENIUS tools create.'}
              </p>
            </article>
            <article className="rounded-2xl border border-slate-200 bg-white p-6">
              <h3 className="text-lg font-bold text-slate-900">
                {lang === 'ar' ? 'رمز QR ديناميكي' : lang === 'fr' ? 'QR code dynamique' : lang === 'es' ? 'Código QR dinámico' : 'Dynamic QR code'}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {lang === 'ar' ? 'يستخدم عادةً رابطاً قصيراً تديره منصة وسيطة. يمكن للمالك تغيير الوجهة لاحقاً أو الاطلاع على إحصاءات المسح، لكن استمرار الخدمة يعتمد على مزود التحويل وشروطه.' : lang === 'fr' ? 'Il utilise généralement un lien court géré par une plateforme intermédiaire. Le propriétaire peut modifier la destination ou consulter des statistiques de scans, mais le fonctionnement dépend du fournisseur et de ses conditions.' : lang === 'es' ? 'Suele utilizar un enlace corto gestionado por una plataforma intermediaria. El propietario puede cambiar el destino o consultar estadísticas de escaneos, pero su funcionamiento depende del proveedor y de sus condiciones.' : 'It usually uses a short link managed by a third-party platform. The owner may be able to change the destination or view scan statistics, but continued operation depends on that provider and its terms.'}
              </p>
              <p className="mt-3 text-xs font-semibold text-slate-600">
                {lang === 'ar' ? 'الرموز الديناميكية غير متاحة حالياً في QR GENIUS.' : lang === 'fr' ? 'Les codes dynamiques ne sont pas proposés actuellement par QR GENIUS.' : lang === 'es' ? 'QR GENIUS no ofrece códigos dinámicos por ahora.' : 'Dynamic QR codes are not currently offered by QR GENIUS.'}
              </p>
            </article>
          </div>
        </details>
        <details>
          <summary className="cursor-pointer py-4 font-semibold text-slate-900">
            {{ en:'Plans and availability', ar:'الباقات المتاحة', fr:'Offres disponibles', es:'Planes disponibles' }[lang]}
          </summary>
      <PricingSection lang={lang} onSelectFree={() => onNavigate('generator')} />
        </details>
      </div>
      {/* Homepage FAQs: concise answers that match the actual product */}
      <section className="py-9 bg-slate-50 border-y border-slate-200" aria-labelledby="home-faq-heading">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <h2 id="home-faq-heading" className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            {lang === 'ar' ? 'أسئلة شائعة حول QR GENIUS' : lang === 'fr' ? 'Questions fréquentes sur QR GENIUS' : lang === 'es' ? 'Preguntas frecuentes sobre QR GENIUS' : 'QR GENIUS FAQs'}
          </h2>
          <div className="mt-6 divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white px-5">
            {homeFaq.map((item) => <details key={item.question} className="py-4">
              <summary className="cursor-pointer font-semibold text-slate-900">{item.question}</summary>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">{item.answer}</p>
            </details>)}
          </div>
          <p className="mt-5 text-sm text-slate-600">
            {lang === 'ar' ? 'للمزيد من الإجابات، راجع' : lang === 'fr' ? 'Pour plus de réponses, consultez' : lang === 'es' ? 'Para más respuestas, consulta' : 'For more answers, visit our'}
            {' '}<a href={lang === 'en' ? '/faq' : `/${lang}/faq`} onClick={(event) => { event.preventDefault(); onNavigate('faq'); }} className="font-semibold text-indigo-700 underline underline-offset-2">
              {lang === 'ar' ? 'صفحة الأسئلة الشائعة' : lang === 'fr' ? 'la FAQ complète' : lang === 'es' ? 'las preguntas frecuentes' : 'full FAQ page'}
            </a>.
          </p>
        </div>
      </section>

      {(lang === 'en' || lang === 'es') && (
        <aside className="mx-auto max-w-5xl px-5 py-8 text-center">
          <a href={'/'+lang+'/blog/'} className="font-semibold text-indigo-700 underline underline-offset-4">
            {lang === 'es' ? 'Guías prácticas para escanear, crear e imprimir códigos QR' : 'Practical guides to scanning, creating and printing QR codes'}
          </a>
        </aside>
      )}
    </div>
  );
};

