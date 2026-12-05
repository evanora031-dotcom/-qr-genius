import { copy } from './copy';
import { guide } from './guide';
import type { Lang } from './model';

export function pathFor(lang: Lang) {
  return (lang === 'en' ? '' : '/' + lang) + '/tools/guest-connect';
}

export function guestMetadata(lang: Lang, origin = 'https://getqrgenius.com') {
  const url = origin + pathFor(lang);
  const title = guide[lang].title + ' | QR Genius Guest Connect';
  const description = copy[lang].intro + ' ' + guide[lang].about;
  const schema = {
    '@context': 'https://schema.org', '@type': 'WebApplication',
    name: 'QR Genius Guest Connect', description: copy[lang].intro, url, inLanguage: lang,
    applicationCategory: 'BusinessApplication', operatingSystem: 'Web'
  };
  return {
    url, title, schema,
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
}
