import { copy } from './copy';
import { guide } from './guide';
import { guestSEOContent } from './SEOContent';
import type { Lang } from './model';

export function pathFor(lang: Lang) {
  return (lang === 'en' ? '' : '/' + lang) + '/tools/guest-connect';
}

const descriptions:Record<Lang,string>={
  en:'Build multilingual hotel room QR cards for guest service requests. Create room-specific WhatsApp links and printable PDF cards for your reception team.',
  ar:'أنشئ بطاقات QR متعددة اللغات لغرف الفنادق والرياضات، مع طلبات واتساب محددة لكل غرفة وملف PDF جاهز للطباعة.',
  fr:'Créez des cartes QR multilingues par chambre pour les demandes clients sur WhatsApp et imprimez un PDF pour votre réception.',
  es:'Crea tarjetas QR multilingües por habitación para solicitudes de huéspedes en WhatsApp y descarga un PDF listo para imprimir.'
};
const titles:Record<Lang,string>={
  en:'Guest Connect | Hotel room WhatsApp request QR cards',
  ar:'Guest Connect | بطاقات QR لطلبات نزلاء الفنادق',
  fr:'Guest Connect | Cartes QR de demandes WhatsApp par chambre',
  es:'Guest Connect | Tarjetas QR de solicitudes por habitación'
};

export function guestMetadata(lang: Lang, origin = 'https://getqrgenius.com') {
  const url = origin + pathFor(lang);
  const title = titles[lang];
  const description = descriptions[lang];
  const schema = {
    '@context': 'https://schema.org', '@type': 'WebApplication',
    name: 'QR Genius Guest Connect', description, url, inLanguage: lang,
    applicationCategory: 'BusinessApplication', operatingSystem: 'Web'
  };
  const faqSchema = {
    '@context':'https://schema.org','@type':'FAQPage',
    mainEntity:guestSEOContent[lang].faqs.map(item=>({
      '@type':'Question',name:item.q,
      acceptedAnswer:{'@type':'Answer',text:item.a}
    }))
  };
  return {
    url, title, schema, faqSchema,
    names: { description, 'twitter:title': title, 'twitter:description': description },
    properties: { 'og:title': title, 'og:description': description, 'og:url': url, 'og:image:alt': title }
  };
}

export function updateGuestMetadata(lang: Lang) {
  const meta = guestMetadata(lang);
  document.title = meta.title;
  document.querySelector('link[rel="canonical"]')?.setAttribute('href', meta.url);
  for (const [attribute, values] of [['name', meta.names], ['property', meta.properties]] as const) {
    for (const [key, value] of Object.entries(values)) {
      document.querySelector('meta[' + attribute + '="' + key + '"]')?.setAttribute('content', value);
    }
  }
  const schema = document.getElementById('guest-connect-schema');
  if (schema) schema.textContent = JSON.stringify(meta.schema);
  const faq = document.getElementById('guest-connect-faq-schema');
  if (faq) faq.textContent = JSON.stringify(meta.faqSchema);
}
